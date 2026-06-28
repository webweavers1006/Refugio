import { geographyWriteRepository } from "../repositories/geography.write.repository";
import { validateGeographyRules } from "./geography.validation.service";

export async function createGeography(data) {
  const validation = await validateGeographyRules(data);
  if (!validation.success) return validation;

  try {
    const result = await geographyWriteRepository.create(data);
    return { success: true, data: result, message: "Estado creado exitosamente." };
  } catch (error) {
    return { success: false, error: "Error al crear el estado." };
  }
}

export async function updateGeography(id, data) {
  const validation = await validateGeographyRules(data, id);
  if (!validation.success) return validation;

  try {
    const result = await geographyWriteRepository.update(id, data);
    return { success: true, data: result, message: "Estado actualizado exitosamente." };
  } catch (error) {
    return { success: false, error: "Error al actualizar el estado." };
  }
}

export async function deleteGeography(id) {
  try {
    await geographyWriteRepository.softDelete(id);
    return { success: true, message: "Estado eliminado exitosamente." };
  } catch (error) {
    return { success: false, error: "Error al eliminar el estado." };
  }
}
