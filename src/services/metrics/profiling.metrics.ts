import { Profiling } from "../../models/profiling";
import { MetricsProvider } from "./metrics.interface";

export class ProfilingMetrics implements MetricsProvider {
     async getMetrics(whereClause: any) {
        const [total, verified] = await Promise.all([
            Profiling.count({ where: whereClause }),
            Profiling.count({ where: { status: "verified", ...whereClause } }),
        ]);

        return {
            totalProfiling: total,
            totalVerifiedData: verified,
        };
     }
}