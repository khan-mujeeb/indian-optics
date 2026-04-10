import { RecordForm } from "@/components/RecordForm";
import { RecordTable } from "@/components/RecordTable";
import { SearchBar } from "@/components/SearchBar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/useAuth";
import {
  useAddRecord,
  useDeleteRecord,
  useRecords,
  useSearchRecords,
  useUpdateRecord,
} from "@/hooks/useRecords";
import type { RecordInput, SpectacleRecord } from "@/types";
import {
  ArrowUpDown,
  CalendarDays,
  ChevronDown,
  Eye,
  IndianRupee,
  LogOut,
  Plus,
  SortAsc,
  Users,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";

type SortKey = "date" | "name";

// ── Helpers ─────────────────────────────────────────────────────────────────

function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Returns label like "January 2026" for a given month offset (0 = current month) */
function monthLabel(offset: number) {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() - offset);
  return d.toLocaleString("en-IN", { month: "long", year: "numeric" });
}

/** Returns { month: 0-11, year } for a given offset */
function monthYear(offset: number) {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() - offset);
  return { month: d.getMonth(), year: d.getFullYear() };
}

// ── StatCard ─────────────────────────────────────────────────────────────────

function StatCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  sub?: string;
}) {
  return (
    <Card className="bg-card shadow-subtle border-border">
      <CardContent className="p-5 flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
            {label}
          </p>
          <p className="font-display text-2xl font-bold text-foreground mt-0.5">
            {value}
          </p>
          {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
        </div>
      </CardContent>
    </Card>
  );
}

// ── MonthFilter ──────────────────────────────────────────────────────────────

interface MonthFilterProps {
  value: number | null; // null = "All Records"; 0 = current month; 1 = last month; etc.
  onChange: (v: number | null) => void;
}

const MONTH_OPTIONS = Array.from({ length: 12 }, (_, i) => i);

function MonthFilter({ value, onChange }: MonthFilterProps) {
  return (
    <div className="relative w-full md:w-auto" data-ocid="month-filter">
      <select
        value={value === null ? "all" : String(value)}
        onChange={(e) => {
          const v = e.target.value;
          onChange(v === "all" ? null : Number(v));
        }}
        className="w-full md:w-auto appearance-none bg-card border border-input rounded-md pl-3 pr-8 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
        aria-label="Filter by month"
      >
        <option value="all">All Records</option>
        {MONTH_OPTIONS.map((offset) => (
          <option key={offset} value={String(offset)}>
            {monthLabel(offset)}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
    </div>
  );
}

// ── DashboardPage ────────────────────────────────────────────────────────────

export function DashboardPage() {
  const { logout, principal } = useAuth();
  const { data: allRecords = [], isLoading } = useRecords();
  const addRecord = useAddRecord();
  const updateRecord = useUpdateRecord();
  const deleteRecord = useDeleteRecord();
  const searchMutation = useSearchRecords();

  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<SpectacleRecord | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [searchResults, setSearchResults] = useState<SpectacleRecord[] | null>(
    null,
  );
  const [isSearching, setIsSearching] = useState(false);
  const [monthFilter, setMonthFilter] = useState<number | null>(null); // null = all

  // ── Stats ──────────────────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const totalRevenue = allRecords.reduce((sum, r) => sum + (r.price ?? 0), 0);

    // "This Month" card reflects the selected filter, or current month if "All Records"
    const refMonth =
      monthFilter !== null ? monthYear(monthFilter) : monthYear(0);
    const thisMonth = allRecords.filter((r) => {
      const d = new Date(r.date);
      return (
        d.getMonth() === refMonth.month && d.getFullYear() === refMonth.year
      );
    });

    return {
      total: allRecords.length,
      thisMonth: thisMonth.length,
      totalRevenue,
    };
  }, [allRecords, monthFilter]);

  // ── Displayed records ─────────────────────────────────────────────────────
  const displayedRecords = useMemo(() => {
    const base = searchResults !== null ? searchResults : allRecords;

    // Apply month filter (skip if "All Records")
    const filtered =
      monthFilter !== null
        ? base.filter((r) => {
            const d = new Date(r.date);
            const { month, year } = monthYear(monthFilter);
            return d.getMonth() === month && d.getFullYear() === year;
          })
        : base;

    return [...filtered].sort((a, b) => {
      if (sortKey === "date") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      return a.name.localeCompare(b.name);
    });
  }, [allRecords, searchResults, sortKey, monthFilter]);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleSearch = useCallback(
    async (query: string) => {
      if (!query) {
        setSearchResults(null);
        setIsSearching(false);
        return;
      }
      setIsSearching(true);
      try {
        const results = await searchMutation.mutateAsync(query);
        setSearchResults(results);
      } catch {
        setSearchResults([]);
        toast.error("Search failed. Please try again.");
      } finally {
        setIsSearching(false);
      }
    },
    [searchMutation],
  );

  function openAdd() {
    setEditTarget(null);
    setFormOpen(true);
  }

  function openEdit(record: SpectacleRecord) {
    setEditTarget(record);
    setFormOpen(true);
  }

  async function handleFormSubmit(data: RecordInput) {
    try {
      if (editTarget) {
        await updateRecord.mutateAsync({ id: editTarget.id, input: data });
        toast.success("Record updated successfully.");
      } else {
        await addRecord.mutateAsync(data);
        toast.success("Record added successfully.");
      }
      setFormOpen(false);
      setEditTarget(null);
    } catch {
      toast.error(
        editTarget ? "Failed to update record." : "Failed to add record.",
      );
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteRecord.mutateAsync(id);
      toast.success("Record deleted.");
      if (searchResults !== null) {
        setSearchResults((prev) =>
          prev ? prev.filter((r) => r.id !== id) : null,
        );
      }
    } catch {
      toast.error("Failed to delete record.");
    }
  }

  const isFormLoading = addRecord.isPending || updateRecord.isPending;

  const thisMonthLabel =
    monthFilter !== null ? monthLabel(monthFilter) : monthLabel(0);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <header className="bg-card border-b border-border shadow-subtle sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg gradient-primary flex items-center justify-center shrink-0">
              <Eye className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-foreground text-sm sm:text-lg leading-tight truncate">
                Indian Optics
                <span className="hidden sm:inline text-muted-foreground font-normal">
                  {" "}
                  — Dashboard
                </span>
              </h1>
              {principal && (
                <p className="text-xs text-muted-foreground truncate hidden sm:block">
                  {principal.slice(0, 16)}…
                </p>
              )}
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={logout}
            className="gap-1.5 shrink-0 text-xs sm:text-sm"
            data-ocid="logout-btn"
          >
            <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Logout</span>
          </Button>
        </div>
      </header>

      {/* ── Main Content ────────────────────────────────────────────────── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Stats */}
        <section
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4"
          data-ocid="stats-row"
        >
          <StatCard
            icon={<Users className="w-5 h-5 text-primary" />}
            label="Total Records"
            value={stats.total}
            sub="All time customers"
          />
          <StatCard
            icon={<CalendarDays className="w-5 h-5 text-primary" />}
            label={monthFilter !== null ? "Selected Month" : "This Month"}
            value={stats.thisMonth}
            sub={thisMonthLabel}
          />
          <StatCard
            icon={<IndianRupee className="w-5 h-5 text-primary" />}
            label="Total Revenue"
            value={formatINR(stats.totalRevenue)}
            sub="All time sales"
          />
        </section>

        <Separator />

        {/* Toolbar: search + sort + add */}
        <section className="flex flex-col gap-3" data-ocid="toolbar">
          {/* Row 1: search + sort */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex-1 min-w-0">
              <SearchBar
                onSearch={handleSearch}
                placeholder="Search by name or phone…"
              />
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {isSearching && (
                <span className="text-xs text-muted-foreground animate-pulse">
                  Searching…
                </span>
              )}
              {searchResults !== null && !isSearching && (
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {searchResults.length} result
                  {searchResults.length !== 1 ? "s" : ""}
                </span>
              )}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setSortKey((k) => (k === "date" ? "name" : "date"))
                }
                className="gap-2 whitespace-nowrap"
                data-ocid="sort-toggle"
              >
                {sortKey === "date" ? (
                  <>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                    <span>By Date</span>
                  </>
                ) : (
                  <>
                    <SortAsc className="w-3.5 h-3.5" />
                    <span>By Name</span>
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Row 2: month filter + add button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:justify-between">
            <MonthFilter value={monthFilter} onChange={setMonthFilter} />
            <Button
              type="button"
              onClick={openAdd}
              className="gap-2 w-full sm:w-auto"
              data-ocid="add-record-btn"
            >
              <Plus className="w-4 h-4" />
              Add Record
            </Button>
          </div>

          {/* Active filter indicator */}
          {monthFilter !== null && (
            <p className="text-xs text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {displayedRecords.length}
              </span>{" "}
              record{displayedRecords.length !== 1 ? "s" : ""} for{" "}
              <span className="font-medium text-foreground">
                {monthLabel(monthFilter)}
              </span>
              .{" "}
              <button
                type="button"
                onClick={() => setMonthFilter(null)}
                className="underline text-primary hover:text-primary/80 transition-colors"
                data-ocid="clear-month-filter"
              >
                Clear filter
              </button>
            </p>
          )}
        </section>

        {/* Records */}
        <section>
          <RecordTable
            records={displayedRecords}
            isLoading={isLoading}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        </section>
      </main>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="bg-muted/40 border-t border-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Indian Optics. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground transition-colors"
          >
            caffeine.ai
          </a>
        </div>
      </footer>

      {/* ── Record Form Modal ───────────────────────────────────────────── */}
      <RecordForm
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditTarget(null);
        }}
        onSubmit={handleFormSubmit}
        isLoading={isFormLoading}
        initialData={editTarget}
      />
    </div>
  );
}
