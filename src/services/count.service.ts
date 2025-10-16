// src/services/count.service.ts
import { Op, fn, col } from "sequelize";
import { IBaseModel } from "../repositories/interfaces/base.model.interface";

export interface CountParams {
    userId: number;
    filter?: any;
    statusList?: string[];
    priorityList?: string[];
}

export class CountService {
    private model: IBaseModel;

    constructor(model: IBaseModel) {
        this.model = model;
    }

    public async getCounts(params: CountParams) {
        try {
            const {
                userId,
                filter,
                statusList,     // optional
                priorityList,   // optional
            } = params;

            let whereClause: any = {};

            // ✅ Date filter
            if (filter?.startDate && filter?.endDate) {
                const startDate = new Date(filter.startDate);
                const endDate = new Date(filter.endDate);
                endDate.setHours(23, 59, 59, 999);
                whereClause.createdAt = { [Op.between]: [startDate, endDate] };
            }

            // ✅ Role-based filter
            if (filter?.assignedTo) {
                whereClause.assigned_to = userId;
            } else if (filter?.assignedBy) {
                whereClause.assigned_by = userId;
            } else {
                whereClause.created_by = userId;
            }

            // ✅ Total count
            const totalCount = await this.model.count({ where: whereClause });
            const counts: Record<string, any> = { total: totalCount };

            // ✅ Status counts (if provided)
            if (statusList && statusList.length > 0) {
                const statusCountsRaw = await this.model.findAll({
                    where: { ...whereClause, status: { [Op.in]: statusList } },
                    attributes: ["status", [fn("COUNT", col("id")), "count"]],
                    group: ["status"],
                    raw: true,
                });

                // Initialize with 0
                statusList.forEach((s) => (counts[s] = 0));
                for (const row of statusCountsRaw) {
                    counts[row.status] = Number(row.count);
                }
            }

            // ✅ Priority counts (if provided)
            if (priorityList && priorityList.length > 0) {
                const priorityCountsRaw = await this.model.findAll({
                    where: { ...whereClause, priority: { [Op.in]: priorityList } },
                    attributes: ["priority", [fn("COUNT", col("id")), "count"]],
                    group: ["priority"],
                    raw: true,
                });

                const priorityCounts: Record<string, number> = {};
                priorityList.forEach((p) => (priorityCounts[p] = 0));
                for (const row of priorityCountsRaw) {
                    priorityCounts[row.priority] = Number(row.count);
                }

                counts["priority"] = priorityCounts;
            }

            return counts;
        } catch (error: any) {
            console.error("Error in CountService.getCounts:", error);
            throw error;
        }
    }
}
