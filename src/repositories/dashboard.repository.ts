import { Op } from "sequelize";
import { LeadMetrics } from "../services/metrics/lead.metrics";
import { VendorMetrics } from "../services/metrics/vendor.metrics";
import { CustomerMetrics } from "../services/metrics/customer.metrics";
import { ProfilingMetrics } from "../services/metrics/profiling.metrics";
import { MetricsProvider } from "../services/metrics/metrics.interface";

export class DashboardRepository {
    private providers: MetricsProvider[];

    constructor() {
        this.providers = [
            new LeadMetrics(),
            new CustomerMetrics(),
            new VendorMetrics(),
            new ProfilingMetrics(),
        ];
    }

    async getDashboardData(filter?: any): Promise<any> {
        const whereClause = this.buildWhereClause(filter);

        const results = await Promise.all(
            this.providers.map((p) => p.getMetrics(whereClause))
        );

        return Object.assign({}, ...results);
    }
    private buildWhereClause(filter: any): any {
        const where: any = {};

        if (filter?.startDate && filter?.endDate) {
            const startDate = new Date(filter.startDate);
            const endDate = new Date(filter.endDate);
            endDate.setHours(23, 59, 59, 999);
            where.createdAt = { [Op.between]: [startDate, endDate] };
        }

        if (filter?.module && filter?.status) {
            where.status = filter.status;
        }

        return where;
    }

}