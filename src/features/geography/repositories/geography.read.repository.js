import prisma from "@/features/shared/lib/prisma";
import { geographyMapper } from "../mappers/geography.mapper";

export const geographyReadRepository = {
  async findMany({ page, pageSize, searchTerm, sortKey, sortDirection }) {
    const skip = (page - 1) * pageSize;
    const dbKey = geographyMapper.toSortKey(sortKey);
    const orderBy = { [dbKey]: sortDirection || "asc" };

    const where = {
      ...(searchTerm && {
        OR: [
          { name: { contains: searchTerm, mode: "insensitive" } },
          { code: { contains: searchTerm, mode: "insensitive" } },
        ],
      }),
      deletedAt: null,
    };

    const [totalCount, items] = await prisma.$transaction([
      prisma.state.count({ where }),
      prisma.state.findMany({ where, skip, take: pageSize, orderBy }),
    ]);

    return {
      items: geographyMapper.toDomainList(items),
      totalCount,
      totalPages: Math.ceil(totalCount / pageSize),
      page,
      pageSize,
    };
  },

  async findById(id) {
    const item = await prisma.state.findUnique({
      where: { id: Number(id) },
    });
    return geographyMapper.toDomain(item);
  },

  async findByName(name, excludeId = null) {
    return await prisma.state.findFirst({
      where: {
        name: { equals: name, mode: "insensitive" },
        deletedAt: null,
        ...(excludeId && { id: { not: Number(excludeId) } }),
      },
    });
  },

  async findByCode(code, excludeId = null) {
    return await prisma.state.findFirst({
      where: {
        code: { equals: code, mode: "insensitive" },
        deletedAt: null,
        ...(excludeId && { id: { not: Number(excludeId) } }),
      },
    });
  },
};
