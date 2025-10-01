import Customer from "../../models/customer";
import CustomerProduct from "../../models/customer.product";
import { MetricsProvider } from "./metrics.interface";
import { Op } from "sequelize";

export class CustomerMetrics implements MetricsProvider {
    async getMetrics(whereClause: any) {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const [total, newCustomers, returning] = await Promise.all([
            Customer.count({ where: whereClause }),
            Customer.count({
                where: { createdAt: { [Op.gte]: sevenDaysAgo }, ...whereClause },
            }),
            Customer.count({
                include: [{ model: CustomerProduct, as: "products", required: true }],
                where: { "$products.id$": { [Op.ne]: null }, ...whereClause },
            }),
        ]);

        return {
            totalCustomers: total,
            newCustomers,
            returningCustomers: returning,
        };
    }
}
