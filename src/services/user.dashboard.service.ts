import { UserDashboardRepository } from "../repositories/user.dashboard.repository";

export class UserDashboardService {
    private userDashboardRepository: UserDashboardRepository;

    constructor() {
        this.userDashboardRepository = new UserDashboardRepository();
    }

    public getUserDashboardData = async (filter: any, userId?: any) => {
       try {
        return await this.userDashboardRepository.getUserDashboardData(filter, userId);
       } catch (error: any) {
        console.error("Error fetching user dashboard data:", error);
        throw error;
       }
    }
}