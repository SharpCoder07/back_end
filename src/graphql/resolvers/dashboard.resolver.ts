import { DashboardService } from "../../services/dashboard.service";

const dashboardService = new DashboardService();

export const DashboardResolvers = {
    Query: {
        getDashboardData: async (_: any) => {
            return await dashboardService.getDashboardData();
        },
    },
};