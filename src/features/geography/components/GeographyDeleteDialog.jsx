"use client";

import { toast } from "sonner";
import { DeleteConfirmDialog } from "@/components/shared/DeleteConfirmDialog";
import { deleteStateAction } from "../actions/geography.write.action";
import { GEOGRAPHY_CONFIG } from "../config/geography.constants";

export function GeographyDeleteDialog({ item, onOpenChange, onSuccess }) {
  const { LABELS } = GEOGRAPHY_CONFIG.UI;

  const handleDelete = async () => {
    if (!item) return;
    const result = await deleteStateAction(item.id);
    if (result.success) {
      toast.success(result.message);
      onSuccess?.();
    } else {
      toast.error(result.error);
    }
    onOpenChange(false);
  };

  return (
    <DeleteConfirmDialog
      isOpen={!!item}
      onConfirm={handleDelete}
      onCancel={() => onOpenChange(false)}
      title={LABELS.FORM.DELETE_DIALOG.TITLE}
      description={LABELS.FORM.DELETE_DIALOG.DESCRIPTION}
    />
  );
}
