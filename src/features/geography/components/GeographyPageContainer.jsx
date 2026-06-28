import { logger } from "@/features/shared";
import { ErrorAlert } from "@/components/shared/ErrorAlert";
import { TableSkeleton } from "@/components/shared/table/TableSkeleton";
import { Suspense } from "react";
import { GeographyTable } from "./GeographyTable";
import { fetchGeographysList } from "../services/geography.read.service";
import { GEOGRAPHY_CONFIG } from "../config/geography.constants";

export async function GeographyPageContainer({ session, searchParams }) {
  const params = (await searchParams) || {};

  const page = Math.max(1, Number(params.page) || 1);
  const pageSize = Math.min(
    GEOGRAPHY_CONFIG.PAGINATION.MAX_PAGE_SIZE,
    Math.max(1, Number(params.pageSize) || GEOGRAPHY_CONFIG.PAGINATION.DEFAULT_PAGE_SIZE)
  );
  const searchTerm = params.q || "";
  const sortKey = params.sortKey || "name";
  const sortDirection = params.sortDirection === "desc" ? "desc" : "asc";

  let data;
  let error = null;

  try {
    data = await fetchGeographysList({
      page,
      pageSize,
      searchTerm,
      sortKey,
      sortDirection,
    });
  } catch (err) {
    logger.error("Failed to load states page", { error: err.message });
    error = err.message;
  }

  if (error) {
    return <ErrorAlert message={GEOGRAPHY_CONFIG.UI.LABELS.MESSAGES.ERROR.LOAD} />;
  }

  const pagination = {
    page: data.page,
    totalPages: data.totalPages,
    totalCount: data.totalCount,
  };

  return (
    <div>
      <Suspense fallback={<TableSkeleton />}>
        <GeographyTable data={data.items} pagination={pagination} />
      </Suspense>
    </div>
  );
}
