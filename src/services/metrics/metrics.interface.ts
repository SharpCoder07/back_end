export interface MetricsProvider {
    getMetrics(whereClause: any): Promise<Record<string, number | string[]> | any>;
}
