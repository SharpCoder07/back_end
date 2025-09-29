import { DashboardRepository } from "../repositories/dashboard.repository";
export class DashboardService {
    private dashboardRepository: DashboardRepository;

    constructor() {
        this.dashboardRepository = new DashboardRepository();
    }

    public getDashboardData(userId?: string) {
        try {
            return this.dashboardRepository.getDashboardData(userId);
        } catch (error: any) {
            console.error("Error fetching dashboard data:", error);
            throw error;
        }
    }

}