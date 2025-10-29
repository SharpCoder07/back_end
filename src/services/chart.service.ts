import { IBaseModel } from "../repositories/interfaces/base.model.interface";
import { Op, fn, col, literal } from "sequelize";

export interface CountParams {
  userId: number;
  filter?: any;
  statusList?: string[];
}

export class ChartService {
  private model: IBaseModel;
  constructor(model: IBaseModel) {
    this.model = model;
  }
  public async generateChartData(params: CountParams): Promise<any> {
    try {
      const { userId, filter, statusList = [] } = params;
      let whereClause: any = {};

      const now = new Date();
      const startDate = filter?.startDate
        ? new Date(filter.startDate)
        : new Date(now.getFullYear(), now.getMonth(), 1);
      const endDate = filter?.endDate
        ? new Date(filter.endDate)
        : new Date(now.getFullYear(), now.getMonth() + 1, 0);

      endDate.setHours(23, 59, 59, 999);
      whereClause.createdAt = { [Op.between]: [startDate, endDate] };

      // 🟢 Build dynamic SELECT fields based on statusList
      const attributes: any[] = [
        [fn("YEARWEEK", col("createdAt"), 1), "week"],
        [fn("COUNT", col("id")), "total"],
      ];

      // Dynamically add SUM(CASE WHEN ...) for each status
      for (const status of statusList) {
        attributes.push([
          fn(
            "SUM",
            literal(`CASE WHEN status = '${status}' THEN 1 ELSE 0 END`)
          ),
          status,
        ]);
      }

      const chartData = await this.model.findAll({
        where: { ...whereClause, created_by: userId },
        attributes,
        group: [fn("YEARWEEK", col("createdAt"), 1)],
        order: [[fn("YEARWEEK", col("createdAt"), 1), "ASC"]],
        raw: true,
      });

      // 🟢 Always show 4 weeks (fill missing ones with 0)
      const labels = ["Week 1", "Week 2", "Week 3", "Week 4"];
      const data: any = { total: [0, 0, 0, 0] };

      // Create empty arrays for each status dynamically
      for (const status of statusList) {
        data[status] = [0, 0, 0, 0];
      }

      chartData.forEach((item, i) => {
        const index = i < 4 ? i : 3;
        data.total[index] = Number(item.total) || 0;

        for (const status of statusList) {
          data[status][index] = Number(item[status]) || 0;
        }
      });

      return {
        type: "weekWiseData",
        labels,
        data,
      };
    } catch (error: any) {
      console.error("Error generating chart data:", error);
      throw error;
    }
  }
}
