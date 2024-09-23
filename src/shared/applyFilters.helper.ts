export function applyFilters(filters, whereClause, allowedFilters = []) {
    if (filters) {
        Object.keys(filters).forEach((key) => {
            if (allowedFilters.includes(key)) {
            whereClause[key] = filters[key];
            }
        });
    }
}
