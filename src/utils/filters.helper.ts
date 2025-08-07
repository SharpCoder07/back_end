import { Op } from 'sequelize';

export function applyFilters(filters: any, whereClause: any, allowedFilters: any, filterColumnName?: string): void {
  if (filters) {
    Object.keys(filters).forEach((key: any) => {
      if (allowedFilters.includes(key) && key !== filterColumnName && filters[key] !== undefined && filters[key] !== '') {
        whereClause[key] = filters[key];
      }
    });
  }
}

export function applyDateRangeFilter(
  filters: Record<string, any>,
  fromKey: string,
  toKey: string,
  targetField: string,
  whereClause: Record<string, any>
) {
  console.log("Applying date range filter", filters, fromKey, toKey, targetField, whereClause);
  if (filters?.[fromKey] && filters?.[toKey]) {
    const startDate = new Date(filters[fromKey]);
    const endDate = new Date(filters[toKey]);
    endDate.setHours(23, 59, 59, 999);

    whereClause[targetField] = {
      [Op.gte]: startDate,
      [Op.lte]: endDate,
    };
  }
}