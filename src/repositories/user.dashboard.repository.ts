import FieldVisit from "../models/field.visit";
import { Lead } from "../models/lead";
import { Profiling } from "../models/profiling";

export class UserDashboardRepository {

    public async getLeadsCounts(userId: number, dateFilter: any) {
        const roles = ['assigned_to', 'assigned_by', 'created_by'];
        const counts: any = {};

        for (const role of roles) {
            counts[role] = {
                total: await Lead.count({ where: { [role]: userId, ...dateFilter } }),
                won: await Lead.count({ where: { [role]: userId, status: 'won', ...dateFilter } }),
                lost: await Lead.count({ where: { [role]: userId, status: 'loss', ...dateFilter } }),
            };
        }

        return counts;
    }

    // ---------------- Generic Ticket Counts ----------------
    public async getTicketsCounts(Model: any, userId: number, dateFilter: any) {
        const roles = ["created_by", "assigned_to", "assigned_by"];
        const statuses = ["open", "closed", "in-progress"];
        const priorities = ["high", "low"];

        const counts: any = {};

        for (const role of roles) {
            const key = role === "created_by" ? "createdBy" :
                        role === "assigned_to" ? "assignedTo" : "assignedBy";

            counts[key] = {};
            counts[key].total = await Model.count({ where: { [role]: userId, ...dateFilter } });

            for (const status of statuses) {
                const mappedKey = status === "in-progress" ? "inProgress" : status;
                counts[key][mappedKey] = await Model.count({ where: { [role]: userId, status, ...dateFilter } });
            }

            for (const priority of priorities) {
                const priorityKey = `${priority}Priority`;
                counts[key][priorityKey] = await Model.count({ where: { [role]: userId, priority, ...dateFilter } });
            }
        }

        return counts;
    }

    // ---------------- Simple Count ----------------
    public async getSimpleCount(Model: any, field: string, userId: number, dateFilter: any) {
        return Model.count({ where: { [field]: userId, ...dateFilter } });
    }

    // ---------------- Field Visits ----------------
    public async getFieldVisitsCounts(userId: number, dateFilter: any) {
        const counts: any = {};
        counts.assignedTo = await FieldVisit.count({ where: { assigned_to: userId, ...dateFilter } });
        counts.assignedBy = await FieldVisit.count({ where: { assigned_by: userId, ...dateFilter } });
        counts.createdBy = await FieldVisit.count({ where: { created_by: userId, ...dateFilter } });
        return counts;
    }

    // ---------------- Profilings ----------------
    public async getProfilingsCounts(userId: number, dateFilter: any) {
        const counts: any = {};
        counts.assignedTo = await Profiling.count({ where: { assigned_to: userId, ...dateFilter } });
        counts.assignedBy = await Profiling.count({ where: { assigned_by: userId, ...dateFilter } });
        counts.createdBy = await Profiling.count({ where: { created_by: userId, ...dateFilter } });
        counts.fvAssignedBy = await Profiling.count({ where: { fv_assigned_by: userId, ...dateFilter } });
        counts.fvAssignedTo = await Profiling.count({ where: { fv_assigned_to: userId, ...dateFilter } });
        return counts;
    }

}
