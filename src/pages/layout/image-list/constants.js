// image-list/constants.js
/**
 * 图库页面常量
 */
export const VIEW_MODES = {
  GRID: "grid", // 网格视图
  LIST: "list", // 列表视图
  DETAILS: "details", // 详情视图
};

export const SORT_OPTIONS = {
  NAME_ASC: { field: "name", order: "asc", label: "名称 A-Z" },
  NAME_DESC: { field: "name", order: "desc", label: "名称 Z-A" },
  SIZE_ASC: { field: "size", order: "asc", label: "大小 ↑" },
  SIZE_DESC: { field: "size", order: "desc", label: "大小 ↓" },
  DATE_ASC: { field: "mtime", order: "asc", label: "日期 ↑" },
  DATE_DESC: { field: "mtime", order: "desc", label: "日期 ↓" },
};

export const PAGE_SIZES = [20, 50, 100, 200];

export const THUMBNAIL_SIZES = {
  SMALL: { width: 150, height: 150 },
  MEDIUM: { width: 300, height: 300 },
  LARGE: { width: 600, height: 600 },
};
