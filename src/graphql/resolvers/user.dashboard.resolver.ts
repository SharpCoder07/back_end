import { UserDashboardService } from "../../services/user.dashboard.service";

const userDashboardService = new UserDashboardService();

export const UserDashboardResolvers = {

    Query: {
        userDashboard: async (_: any, { id, filter }: { id?: string, filter: any }, context: any) => {
            const userId = id || context?.user?.id;
            return await userDashboardService.getUserDashboardData(filter, userId);
        },
    },
};