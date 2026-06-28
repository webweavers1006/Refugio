"use server";

import { createProtectedAction, createProtectedFunction } from "@/features/shared/lib/safe-action";
import {
  createGeography,
  updateGeography,
  deleteGeography,
} from "../services/geography.write.service";
import { GEOGRAPHY_CONFIG } from "../config/geography.constants";
import { geographySchema } from "../schemas/geography.schema";
import { logger } from "@/features/shared";
import { revalidatePath } from "next/cache";

export const saveStateAction = createProtectedAction(
  (data) => data.id ? GEOGRAPHY_CONFIG.PERMISSIONS.UPDATE : GEOGRAPHY_CONFIG.PERMISSIONS.WRITE,
  geographySchema,
  async (data) => {
    try {
      const { id, ...rest } = data;

      let result;
      if (id) {
        result = await updateGeography(id, rest);
      } else {
        result = await createGeography(rest);
      }

      if (result.success) {
        revalidatePath(GEOGRAPHY_CONFIG.PATH);
      }
      return result;
    } catch (error) {
      logger.error("Failed to save state", { error: error.message });
      return { success: false, error: "Error inesperado en el servidor." };
    }
  }
);

export const deleteStateAction = createProtectedFunction(
  GEOGRAPHY_CONFIG.PERMISSIONS.DELETE,
  async (id) => {
    try {
      const result = await deleteGeography(id);
      if (result.success) {
        revalidatePath(GEOGRAPHY_CONFIG.PATH);
      }
      return result;
    } catch (error) {
      logger.error("Failed to delete state", { error: error.message, stateId: id });
      return { success: false, error: "Error inesperado al eliminar." };
    }
  }
);
