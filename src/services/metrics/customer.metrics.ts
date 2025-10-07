import Customer from "../../models/customer";
import CustomerProduct from "../../models/customer.product";
import { MetricsHelper } from "./metrics.helper";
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
            weeklyCustomerChartData: await MetricsHelper.getWeeklyData(Customer, whereClause),
            customerPieChartData: await this.getWeeklyStatusCounts(whereClause),
        };
    }

    async getWeeklyStatusCounts(whereClause: any) {
        const now = new Date();
        const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
        const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

        const finalWhere = {
            createdAt: { [Op.between]: [firstDay, lastDay] },
            ...whereClause,
        };

        const products = await CustomerProduct.findAll({
            attributes: ['customer_id', 'start_date', 'expiry_date'],
            where: finalWhere,
            raw: true,
        });

        const totalCounts = {
            subscription: 0,
            perpetual: 0,
            active: 0,
            expired: 0,
            unpurchased: 0,
        };

        const customerIdsWithProducts = new Set<number>();

        products.forEach(p => {
            customerIdsWithProducts.add(p.customer_id);

            const start = p.start_date ? new Date(p.start_date) : null;
            const end = p.expiry_date ? new Date(p.expiry_date) : null;

            if (!start && !end) totalCounts.perpetual += 1;
            else if (start && end) {
                if (end < now) totalCounts.expired += 1;
                else if (start <= now && end >= now) totalCounts.active += 1;
                else if (start > now) totalCounts.subscription += 1;
            }
        });

        const allCustomers = await Customer.findAll({ attributes: ['id'], where: finalWhere, raw: true });
        allCustomers.forEach(c => {
            if (!customerIdsWithProducts.has(c.id)) {
                totalCounts.unpurchased += 1;
            }
        });

        return [{
            label: Object.keys(totalCounts),
            value: Object.values(totalCounts),
        }];
    }
}
