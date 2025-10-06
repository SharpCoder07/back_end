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

    async getWeeklyStatusCounts(whereClause: any = {}) {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();

        // Determine first and last day of current month
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        const finalWhere = {
            createdAt: { [Op.between]: [firstDay, lastDay] },
            ...whereClause,
        };

        // Fetch all customers along with their products
        const customers = await Customer.findAll({
            where: finalWhere,
            attributes: ["id", "createdAt"],
            include: [
                {
                    model: CustomerProduct,
                    as: "products",
                    attributes: ["start_date", "expiry_date"],
                    required: false,
                },
            ],
            raw: false,
        });

        // Initialize weekly buckets
        const weeklyBuckets: any = [
            { week: "Week 1", subscription: 0, perpetual: 0, active: 0, expired: 0, unpurchased: 0 },
            { week: "Week 2", subscription: 0, perpetual: 0, active: 0, expired: 0, unpurchased: 0 },
            { week: "Week 3", subscription: 0, perpetual: 0, active: 0, expired: 0, unpurchased: 0 },
            { week: "Week 4", subscription: 0, perpetual: 0, active: 0, expired: 0, unpurchased: 0 },
        ];

        const today = new Date();

        customers.forEach((c: any) => {
            const day = new Date(c.createdAt).getDate();
            const weekIndex = Math.min(Math.floor((day - 1) / 7), 3);

            // If customer has no products => unpurchased
            if (!c.products || c.products.length === 0) {
                weeklyBuckets[weekIndex].unpurchased += 1;
                return;
            }

            c.products.forEach((p: any) => {
                let status = "subscription";

                if (!p.start_date && !p.expiry_date) status = "perpetual";
                else if (p.start_date && p.expiry_date) {
                    if (p.expiry_date < today) status = "expired";
                    else if (p.start_date <= today && p.expiry_date > today) status = "active";
                    else status = "subscription"; // future subscription
                }

                weeklyBuckets[weekIndex][status] += 1;
            });
        });

        return weeklyBuckets;
    }

}
