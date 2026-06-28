import { geographyReadRepository } from "../repositories/geography.read.repository";

export async function validateGeographyRules(data, excludeId = null) {
  const errors = {};

  const existingByName = await geographyReadRepository.findByName(data.name, excludeId);
  if (existingByName) {
    errors.name = ["Ya existe un estado con este nombre."];
  }

  const existingByCode = await geographyReadRepository.findByCode(data.code, excludeId);
  if (existingByCode) {
    errors.code = ["Ya existe un estado con este código."];
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      error: "Ya existe un registro con estos datos.",
      details: errors,
    };
  }

  return { success: true };
}
