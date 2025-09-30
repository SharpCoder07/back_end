import { DashboardService } from "../../services/dashboard.service";

const dashboardService = new DashboardService();

export const DashboardResolvers = {
    Query: {
        dashboard: async (_: any, { filter }: { filter: any }) => {
            return await dashboardService.getDashboardData(filter);
        },
    },
};