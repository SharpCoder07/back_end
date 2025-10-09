import { DashboardRepository } from "../repositories/dashboard.repository";
export class DashboardService {
    private dashboardRepository: DashboardRepository;

    constructor() {
        this.dashboardRepository = new DashboardRepository();
    }

    public getDashboardData(filter?: any) {
        try {
            return this.dashboardRepository.getDashboardData(filter);
        } catch (error: any) {
            console.error("Error fetching dashboard data:", error);
            throw error;
        }
    }

}