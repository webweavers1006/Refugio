export const geographyMapper = {
  toDomain(raw) {
    if (!raw) return null;
    return {
      id: raw.id,
      name: raw.name,
      code: raw.code,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    };
  },

  toDomainList(list) {
    if (!list) return [];
    return list.map(this.toDomain);
  },

  toPersistence(domain) {
    return {
      name: domain.name?.trim(),
      code: domain.code?.trim()?.toUpperCase(),
    };
  },

  toSortKey(domainKey) {
    const map = {
      name: "name",
      code: "code",
      createdAt: "createdAt",
    };
    return map[domainKey] || "name";
  },
};
