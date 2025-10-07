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
        const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
        const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

        const finalWhere = {
            createdAt: { [Op.between]: [firstDay, lastDay] },
            ...whereClause,
        };

        const customers = await Customer.findAll({
            where: finalWhere,
            include: [{
                model: CustomerProduct,
                as: 'products',
                attributes: ['start_date', 'expiry_date'],
                required: false,
            }],
            attributes: ['id', 'createdAt'],
            raw: false,
        });

        const totalCounts = { subscription: 0, perpetual: 0, active: 0, expired: 0, unpurchased: 0 };

        customers.forEach((customer: any) => {
            let status = 'unpurchased';

            if (customer.products?.length > 0) {
                const { start_date, expiry_date } = customer.products[0];
                const start = start_date ? new Date(start_date) : null;
                const end = expiry_date ? new Date(expiry_date) : null;

                if (!start && !end) status = 'perpetual';
                else if (start && end) {
                    if (end < now) status = 'expired';
                    else if (start <= now && end > now) status = 'active';
                    else status = 'subscription';
                }
            }

            totalCounts[status as keyof typeof totalCounts] += 1;
        });

        const pieChartData = [{
            label: Object.keys(totalCounts),
            value: Object.values(totalCounts),
        }];

        return pieChartData;
    }
}
