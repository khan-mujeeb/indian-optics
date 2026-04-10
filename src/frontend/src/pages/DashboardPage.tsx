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

function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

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

  // ── Stats ──────────────────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const now = new Date();
    const thisMonth = allRecords.filter((r) => {
      const d = new Date(r.date);
      return (
        d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
      );
    });
    const totalRevenue = allRecords.reduce((sum, r) => sum + (r.price ?? 0), 0);
    return {
      total: allRecords.length,
      thisMonth: thisMonth.length,
      totalRevenue,
    };
  }, [allRecords]);

  // ── Displayed records (search result or all, then sorted) ──────────────────
  const displayedRecords = useMemo(() => {
    const base = searchResults !== null ? searchResults : allRecords;
    return [...base].sort((a, b) => {
      if (sortKey === "date") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      return a.name.localeCompare(b.name);
    });
  }, [allRecords, searchResults, sortKey]);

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

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <header className="bg-card border-b border-border shadow-subtle sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shrink-0">
              <Eye className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-foreground text-base sm:text-lg leading-tight truncate">
                Indian Optics — Dashboard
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
            className="gap-2 shrink-0"
            data-ocid="logout-btn"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </header>

      {/* ── Main Content ────────────────────────────────────────────────── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 space-y-8">
        {/* Stats */}
        <section
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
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
            label="This Month"
            value={stats.thisMonth}
            sub={new Date().toLocaleString("en-IN", {
              month: "long",
              year: "numeric",
            })}
          />
          <StatCard
            icon={<IndianRupee className="w-5 h-5 text-primary" />}
            label="Total Revenue"
            value={formatINR(stats.totalRevenue)}
            sub="All time sales"
          />
        </section>

        <Separator />

        {/* Toolbar */}
        <section className="flex flex-col sm:flex-row items-start sm:items-center gap-3 justify-between">
          <div className="flex items-center gap-3 flex-wrap">
            <SearchBar
              onSearch={handleSearch}
              placeholder="Search by name or phone…"
            />
            {isSearching && (
              <span className="text-xs text-muted-foreground animate-pulse">
                Searching…
              </span>
            )}
            {searchResults !== null && !isSearching && (
              <span className="text-xs text-muted-foreground">
                {searchResults.length} result
                {searchResults.length !== 1 ? "s" : ""} found
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                setSortKey((k) => (k === "date" ? "name" : "date"))
              }
              className="gap-2"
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

            <Button
              type="button"
              onClick={openAdd}
              className="gap-2"
              data-ocid="add-record-btn"
            >
              <Plus className="w-4 h-4" />
              Add Record
            </Button>
          </div>
        </section>

        {/* Table */}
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
