// src/cache/tags.ts
export const PAGE_SECTIONS_TAG_BASE = 'page-sections';

export const pageSectionsTag = (title?: string) =>
    `${PAGE_SECTIONS_TAG_BASE}:${title ?? 'all'}`;
