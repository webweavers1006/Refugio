"use server";

import { createProtectedFunction } from "@/features/shared/lib/safe-action";
import { GEOGRAPHY_CONFIG } from "../config/geography.constants";
import { fetchGeographysList } from "../services/geography.read.service";

export const getStatesListAction = createProtectedFunction(
  GEOGRAPHY_CONFIG.PERMISSIONS.READ,
  async (params) => {
    return fetchGeographysList(params);
  }
);
