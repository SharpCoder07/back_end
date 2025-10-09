import { Lead } from "../../models/lead";
import { MetricsProvider } from "./metrics.interface";

export class LeadMetrics implements MetricsProvider {
    async getMetrics(whereClause: any) {
        const [total, won, lost] = await Promise.all([
            Lead.count({ where: whereClause }),
            Lead.count({ where: { status: "won", ...whereClause } }),
            Lead.count({ where: { status: "loss", ...whereClause } }),
        ]);

        return {
            totalLeads: total,
            leadsWon: won,
            leadsLost: lost,
        };
    }
}
