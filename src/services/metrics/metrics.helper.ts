import { fn, col } from "sequelize";
import { Op } from "sequelize";
import { Lead } from "../../models/lead";

export class MetricsHelper {
    static async getWeeklyData(model: any, whereClause: any = {}) {
        const now = new Date();
        const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
        const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

        const finalWhere = {
            createdAt: { [Op.between]: [firstDay, lastDay] },
            ...whereClause,
        };

        const records = await model.findAll({
            attributes: ["createdAt"],
            where: finalWhere,
            raw: true,
        });

        // Initialize Week 1–4 counts
        const weeklyData = [
            { label: "Week 1", value: 0 },
            { label: "Week 2", value: 0 },
            { label: "Week 3", value: 0 },
            { label: "Week 4", value: 0 },
        ];

        records.forEach((r: any) => {
            const day = new Date(r.createdAt).getDate();
            const weekIndex = Math.min(Math.floor((day - 1) / 7), 3);
            weeklyData[weekIndex].value += 1;
        });

        return weeklyData;
    }
}