import Customer from "../models/customer";
import { Lead } from "../models/lead";
import { Profiling } from "../models/profiling";
import Vendor from "../models/vendor";

export class DashboardRepository {
    public async getDashboardData(userId?: string): Promise<any> {
        try {
            const totalLeads = await Lead.count();
            const totalVendors = await Vendor.count();
            const totalCustomers = await Customer.count();
            const totalVerifiedData = await Profiling.count({ where: { status: 'verified' } });

            const data = {
                totalLeads,
                totalVendors,
                totalCustomers,
                totalVerifiedData,
            };
            return data;
        } catch (error: any) {
            console.error("Error fetching dashboard data:", error);
            throw error;
        }
    }
}