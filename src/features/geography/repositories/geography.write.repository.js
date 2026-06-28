import prisma from "@/features/shared/lib/prisma";
import { geographyMapper } from "../mappers/geography.mapper";

export const geographyWriteRepository = {
  async create(data) {
    const persistence = geographyMapper.toPersistence(data);
    const item = await prisma.state.create({ data: persistence });
    return geographyMapper.toDomain(item);
  },

  async update(id, data) {
    const persistence = geographyMapper.toPersistence(data);
    const item = await prisma.state.update({
      where: { id: Number(id) },
      data: persistence,
    });
    return geographyMapper.toDomain(item);
  },

  async softDelete(id) {
    return await prisma.state.update({
      where: { id: Number(id) },
      data: { deletedAt: new Date() },
    });
  },
};
