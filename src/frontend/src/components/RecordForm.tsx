import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { RecordInput, SpectacleRecord } from "@/types";
import { SpectacleType } from "@/types";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

interface RecordFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: RecordInput) => void;
  isLoading?: boolean;
  initialData?: SpectacleRecord | null;
}

type FormValues = {
  name: string;
  phone: string;
  date: string;
  leftEye: string;
  rightEye: string;
  spectacleType: string;
  price: string;
  comment: string;
};

const SPECTACLE_TYPES = Object.values(SpectacleType);

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

export function RecordForm({
  open,
  onClose,
  onSubmit,
  isLoading = false,
  initialData = null,
}: RecordFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      phone: "",
      date: todayISO(),
      leftEye: "",
      rightEye: "",
      spectacleType: SpectacleType.Reading,
      price: "",
      comment: "",
    },
  });

  const spectacleType = watch("spectacleType");

  useEffect(() => {
    if (open) {
      if (initialData) {
        reset({
          name: initialData.name,
          phone: initialData.phone,
          date: initialData.date,
          leftEye: initialData.leftEye,
          rightEye: initialData.rightEye,
          spectacleType: initialData.spectacleType,
          price: String(initialData.price),
          comment: initialData.comment ?? "",
        });
      } else {
        reset({
          name: "",
          phone: "",
          date: todayISO(),
          leftEye: "",
          rightEye: "",
          spectacleType: SpectacleType.Reading,
          price: "",
          comment: "",
        });
      }
    }
  }, [open, initialData, reset]);

  function handleFormSubmit(values: FormValues) {
    onSubmit({
      name: values.name.trim(),
      phone: values.phone.trim(),
      date: values.date,
      leftEye: values.leftEye.trim(),
      rightEye: values.rightEye.trim(),
      spectacleType: values.spectacleType,
      price: Number.parseFloat(values.price) || 0,
      comment: values.comment.trim() || undefined,
    });
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="max-w-lg max-h-[90vh] overflow-y-auto"
        data-ocid="record-form-modal"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg">
            {initialData ? "Edit Customer Record" : "Add New Customer Record"}
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          className="space-y-5 py-2"
        >
          {/* Customer info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Customer Name *</Label>
              <Input
                id="name"
                placeholder="e.g. Priya Sharma"
                {...register("name", { required: "Name is required" })}
                data-ocid="form-name"
              />
              {errors.name && (
                <p className="text-xs text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                placeholder="e.g. 9876543210"
                {...register("phone", {
                  required: "Phone is required",
                  pattern: {
                    value: /^\d{10}$/,
                    message: "Enter a 10-digit number",
                  },
                })}
                data-ocid="form-phone"
              />
              {errors.phone && (
                <p className="text-xs text-destructive">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="date">Date *</Label>
              <Input
                id="date"
                type="date"
                {...register("date", { required: "Date is required" })}
                data-ocid="form-date"
              />
              {errors.date && (
                <p className="text-xs text-destructive">
                  {errors.date.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="spectacleType">Spectacle Type *</Label>
              <Select
                value={spectacleType}
                onValueChange={(v) => setValue("spectacleType", v)}
              >
                <SelectTrigger id="spectacleType" data-ocid="form-type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {SPECTACLE_TYPES.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Eye readings */}
          <div className="rounded-lg border border-border p-4 space-y-3">
            <p className="text-sm font-medium text-foreground">Eye Readings</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="leftEye">Left Eye (OS)</Label>
                <Input
                  id="leftEye"
                  placeholder="e.g. -1.50 / -0.50 × 90"
                  {...register("leftEye")}
                  data-ocid="form-left-eye"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="rightEye">Right Eye (OD)</Label>
                <Input
                  id="rightEye"
                  placeholder="e.g. -1.00 / -0.25 × 85"
                  {...register("rightEye")}
                  data-ocid="form-right-eye"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="price">Price (₹) *</Label>
            <Input
              id="price"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 2500"
              {...register("price", {
                required: "Price is required",
                min: { value: 0, message: "Price must be positive" },
              })}
              data-ocid="form-price"
            />
            {errors.price && (
              <p className="text-xs text-destructive">{errors.price.message}</p>
            )}
          </div>

          {/* Comment */}
          <div className="space-y-1.5">
            <Label htmlFor="comment">Comment (Optional)</Label>
            <Textarea
              id="comment"
              rows={3}
              placeholder="Add any notes about this customer or order..."
              className="resize-none"
              {...register("comment")}
              data-ocid="form-comment"
            />
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isLoading}
              data-ocid="form-cancel"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} data-ocid="form-submit">
              {isLoading
                ? initialData
                  ? "Saving…"
                  : "Adding…"
                : initialData
                  ? "Save Changes"
                  : "Add Record"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
