"use client";

import { createActionsColumn } from "@/components/shared/TableUtils";
import { MapPin } from "lucide-react";
import { GEOGRAPHY_CONFIG } from "./geography.constants";

export const getGeographyTableColumns = (onEdit, onDelete, can, isPending) => {
  const { LABELS } = GEOGRAPHY_CONFIG.UI;

  return [
    {
      accessorKey: "name",
      header: LABELS.TABLE.NAME,
      cell: (row) => (
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary/70" />
          <span className="font-medium text-foreground">{row.name}</span>
        </div>
      ),
      sortable: true,
    },
    {
      accessorKey: "code",
      header: LABELS.TABLE.CODE,
      cell: (row) => (
        <span className="text-muted-foreground">{row.code}</span>
      ),
      sortable: true,
    },
    createActionsColumn({
      onEdit,
      onDelete,
      can,
      permissions: GEOGRAPHY_CONFIG.PERMISSIONS,
      isFetching: isPending,
      labels: { ACTIONS: LABELS.TABLE.ACTIONS }
    }),
  ];
};
