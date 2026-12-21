/**
 * Chuẩn hóa chuỗi tiếng Việt bỏ dấu để tìm kiếm bài học mượt mà
 * (VD: "su gan bo" khớp với "Sự gắn bó").
 */
export function normalizeVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchesVietnameseQuery(text: string, query: string): boolean {
  const cleanQuery = normalizeVietnamese(query);
  if (!cleanQuery) return true;
  return normalizeVietnamese(text).includes(cleanQuery);
}
