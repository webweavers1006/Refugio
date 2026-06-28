"use cache";

import { geographyReadRepository } from "../repositories/geography.read.repository";
import { logger } from "@/features/shared";

export async function fetchGeographysList(params) {
  try {
    return await geographyReadRepository.findMany(params);
  } catch (error) {
    logger.error("Failed to fetch states list", { error: error.message });
    return { items: [], totalCount: 0, page: 1, totalPages: 1 };
  }
}

export async function fetchGeographyById(id) {
  try {
    if (!id) return null;
    return await geographyReadRepository.findById(id);
  } catch (error) {
    logger.error("Failed to fetch state by id", { error: error.message, stateId: id });
    return null;
  }
}
