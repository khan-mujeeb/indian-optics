import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { SpectacleRecord } from "@/types";
import {
  AlertCircle,
  MessageSquare,
  Pencil,
  Phone,
  Trash2,
} from "lucide-react";
import { useState } from "react";

interface RecordTableProps {
  records: SpectacleRecord[];
  isLoading: boolean;
  onEdit: (record: SpectacleRecord) => void;
  onDelete: (id: string) => void;
}

const TYPE_COLORS: Record<string, string> = {
  Reading: "bg-primary/10 text-primary border-primary/30",
  Distance: "bg-accent/10 text-accent border-accent/30",
  Progressive: "bg-chart-3/10 text-chart-3 border-chart-3/30",
  Sunglasses: "bg-chart-4/10 text-chart-4 border-chart-4/30",
  Bifocal: "bg-secondary text-secondary-foreground border-border",
};

function formatDate(dateStr: string) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

// ── Mobile card skeleton ────────────────────────────────────────────────────
function MobileSkeletonCard() {
  return (
    <Card className="border-border">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <Skeleton className="h-4 w-28" />
        <div className="flex gap-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-24" />
        </div>
        <Skeleton className="h-6 w-20" />
        <div className="flex gap-2 justify-end pt-1">
          <Skeleton className="h-8 w-16 rounded" />
          <Skeleton className="h-8 w-16 rounded" />
        </div>
      </CardContent>
    </Card>
  );
}

// ── Mobile record card ──────────────────────────────────────────────────────
function RecordCard({
  rec,
  onEdit,
  onDelete,
}: {
  rec: SpectacleRecord;
  onEdit: (r: SpectacleRecord) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <Card
      className="border-border hover:shadow-md transition-shadow"
      data-ocid={`record-card-${rec.id}`}
    >
      <CardContent className="p-4 space-y-3">
        {/* Header: name + type badge */}
        <div className="flex items-start justify-between gap-2">
          <p className="font-display font-semibold text-foreground leading-snug">
            {rec.name}
          </p>
          <Badge
            variant="outline"
            className={`shrink-0 text-xs ${TYPE_COLORS[rec.spectacleType] ?? ""}`}
          >
            {rec.spectacleType}
          </Badge>
        </div>

        {/* Phone + date */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5" />
            {rec.phone}
          </span>
          <span>{formatDate(rec.date)}</span>
        </div>

        {/* Eye readings */}
        {(rec.leftEye || rec.rightEye) && (
          <div className="flex flex-wrap gap-3 text-xs font-mono bg-muted/40 rounded-md px-3 py-2">
            {rec.leftEye && (
              <span>
                <span className="font-sans font-medium text-muted-foreground mr-1">
                  OS:
                </span>
                {rec.leftEye}
              </span>
            )}
            {rec.rightEye && (
              <span>
                <span className="font-sans font-medium text-muted-foreground mr-1">
                  OD:
                </span>
                {rec.rightEye}
              </span>
            )}
          </div>
        )}

        {/* Price */}
        <p className="font-display font-bold text-lg text-foreground">
          {formatPrice(rec.price)}
        </p>

        {/* Comment */}
        {rec.comment && (
          <div className="flex items-start gap-2 bg-muted/30 rounded-md px-3 py-2">
            <MessageSquare className="w-3.5 h-3.5 mt-0.5 shrink-0 text-muted-foreground" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              {rec.comment}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 pt-1 border-t border-border/50">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onEdit(rec)}
            className="gap-1.5 h-8 text-muted-foreground hover:text-primary"
            aria-label="Edit record"
            data-ocid={`edit-btn-${rec.id}`}
          >
            <Pencil className="w-3.5 h-3.5" />
            Edit
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onDelete(rec.id)}
            className="gap-1.5 h-8 text-muted-foreground hover:text-destructive"
            aria-label="Delete record"
            data-ocid={`delete-btn-${rec.id}`}
          >
            <Trash2 className="w-3.5 h-3.5" />
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Desktop table skeleton ──────────────────────────────────────────────────
const SKELETON_ROWS = ["a", "b", "c", "d", "e"] as const;
const SKELETON_COLS = [
  "n",
  "ph",
  "dt",
  "le",
  "re",
  "ty",
  "pr",
  "cm",
  "ac",
] as const;

function TableSkeleton() {
  return (
    <>
      {SKELETON_ROWS.map((row) => (
        <TableRow key={row}>
          {SKELETON_COLS.map((col) => (
            <TableCell key={col}>
              <Skeleton className="h-4 w-full" />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}

// ── Empty state (shared) ────────────────────────────────────────────────────
function EmptyState({ colSpan }: { colSpan?: number }) {
  if (colSpan !== undefined) {
    return (
      <TableRow>
        <TableCell colSpan={colSpan}>
          <EmptyStateContent />
        </TableCell>
      </TableRow>
    );
  }
  return <EmptyStateContent />;
}

function EmptyStateContent() {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 gap-4"
      data-ocid="empty-state"
    >
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
        <AlertCircle className="w-8 h-8 text-muted-foreground" />
      </div>
      <div className="text-center">
        <p className="font-display font-semibold text-foreground">
          No records yet
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          Add your first customer record to get started.
        </p>
      </div>
    </div>
  );
}

// ── Main component ──────────────────────────────────────────────────────────
export function RecordTable({
  records,
  isLoading,
  onEdit,
  onDelete,
}: RecordTableProps) {
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  function confirmDelete() {
    if (deleteTarget) {
      onDelete(deleteTarget);
      setDeleteTarget(null);
    }
  }

  return (
    <>
      {/* ── Mobile layout (< md) ── */}
      <div className="md:hidden space-y-3" data-ocid="record-cards">
        {isLoading ? (
          <>
            <MobileSkeletonCard />
            <MobileSkeletonCard />
            <MobileSkeletonCard />
          </>
        ) : records.length === 0 ? (
          <EmptyState />
        ) : (
          records.map((rec) => (
            <RecordCard
              key={rec.id}
              rec={rec}
              onEdit={onEdit}
              onDelete={(id) => setDeleteTarget(id)}
            />
          ))
        )}
      </div>

      {/* ── Desktop layout (md+) ── */}
      <div
        className="hidden md:block rounded-lg border border-border overflow-x-auto"
        data-ocid="record-table"
      >
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead className="font-semibold">Name</TableHead>
              <TableHead className="font-semibold">Phone</TableHead>
              <TableHead className="font-semibold">Date</TableHead>
              <TableHead className="font-semibold">Left Eye</TableHead>
              <TableHead className="font-semibold">Right Eye</TableHead>
              <TableHead className="font-semibold">Type</TableHead>
              <TableHead className="font-semibold text-right">Price</TableHead>
              <TableHead className="font-semibold">Comment</TableHead>
              <TableHead className="font-semibold text-center">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableSkeleton />
            ) : records.length === 0 ? (
              <EmptyState colSpan={9} />
            ) : (
              records.map((rec) => (
                <TableRow
                  key={rec.id}
                  className="hover:bg-muted/20 transition-colors"
                  data-ocid={`record-row-${rec.id}`}
                >
                  <TableCell className="font-medium min-w-[130px]">
                    <span className="truncate block max-w-[160px]">
                      {rec.name}
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground min-w-[110px]">
                    {rec.phone}
                  </TableCell>
                  <TableCell className="text-muted-foreground min-w-[110px]">
                    {formatDate(rec.date)}
                  </TableCell>
                  <TableCell className="font-mono text-xs min-w-[100px]">
                    {rec.leftEye || (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="font-mono text-xs min-w-[100px]">
                    {rec.rightEye || (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="min-w-[110px]">
                    <Badge
                      variant="outline"
                      className={TYPE_COLORS[rec.spectacleType] ?? ""}
                    >
                      {rec.spectacleType}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold min-w-[90px]">
                    {formatPrice(rec.price)}
                  </TableCell>
                  <TableCell className="min-w-[160px] max-w-[200px]">
                    {rec.comment ? (
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {rec.comment}
                      </p>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-center min-w-[100px]">
                    <div className="flex items-center justify-center gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(rec)}
                        className="h-8 w-8 text-muted-foreground hover:text-primary"
                        aria-label="Edit record"
                        data-ocid={`edit-btn-${rec.id}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setDeleteTarget(rec.id)}
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        aria-label="Delete record"
                        data-ocid={`delete-btn-${rec.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* ── Delete confirmation ── */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
      >
        <AlertDialogContent data-ocid="delete-confirm-dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Record?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The customer record will be
              permanently removed from Indian Optics.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="delete-cancel">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="delete-confirm"
            >
              Yes, Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
