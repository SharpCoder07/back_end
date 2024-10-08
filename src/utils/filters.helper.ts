export function applyFilters(filters: any, whereClause: any, allowedFilters:any): void{
    if (filters) {
        Object.keys(filters).forEach((key: any) => {
            if (allowedFilters.includes(key)) {
                whereClause[key] = filters[key];
            }
        });
    }
}
