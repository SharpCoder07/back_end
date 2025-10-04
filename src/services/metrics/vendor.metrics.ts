import Vendor from "../../models/vendor";
import { MetricsProvider } from "./metrics.interface";

export class VendorMetrics implements MetricsProvider {
     async getMetrics(whereClause: any) {
        const [total, active, inactive] = await Promise.all([
            Vendor.count({ where: whereClause }),
            Vendor.count({ where: { status: "active", ...whereClause } }),
            Vendor.count({ where: { status: "inactive", ...whereClause } }),
        ]);

        return {
            totalVendors: total,
            activeVendors: active,
            inactiveVendors: inactive,
        }
    }
}