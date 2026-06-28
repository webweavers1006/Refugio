"use client";

import { useMemo } from "react";
import { usePermission } from "@/features/permissions/components/PermissionsProvider";
import { getGeographyTableColumns } from "../config/geography.columns";
import { useGeographyDialogs } from "../hooks/use-geography-table-dialogs";
import { useGeographyTableFilters } from "../hooks/use-geography-table-filters";
import { GeographyTableView } from "./GeographyTableView";

export function GeographyTable({ data, pagination }) {
  const { can } = usePermission();
  const dialogState = useGeographyDialogs();

  const { isPending, filters, paginationState, sortConfig, handlers } =
    useGeographyTableFilters(pagination);

  const columns = useMemo(
    () => getGeographyTableColumns(dialogState.handleEdit, dialogState.handleDelete, can),
    [can, dialogState.handleEdit, dialogState.handleDelete]
  );

  return (
    <GeographyTableView
      items={data}
      isPending={isPending}
      pagination={paginationState}
      filters={filters}
      sortConfig={sortConfig}
      handlers={handlers}
      dialogState={dialogState}
      columns={columns}
    />
  );
}
