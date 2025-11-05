import { IBaseModel } from "../repositories/interfaces/base.model.interface";
import { Op, fn, col, literal } from "sequelize";

export interface CountParams {
  userId: number;
  filter?: any;
  statusList?: string[];
  type: "week" | "month" | "day";
}

export class ChartService {
  private model: IBaseModel;

  constructor(model: IBaseModel) {
    this.model = model;
  }

  // ---------------------- 🧩 Utility Functions ----------------------

  private getMonthName(month: number): string {
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return monthNames[month - 1] || `Month ${month}`;
  }

  private getDayName(dayIndex: number): string {
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return dayNames[dayIndex] || `Day ${dayIndex}`;
  }

  /**
   * Compute start & end date based on filters and chart frame
   */
  private getDateRange(filter: any): {
    startDate: Date;
    endDate: Date;
    chartFrame: string;
  } {
    const now = new Date();

    const year = filter?.year ? parseInt(filter.year) : now.getFullYear();
    const month = filter?.month ? parseInt(filter.month) - 1 : now.getMonth();

    let chartFrame = filter?.chartFrame;
    if (!chartFrame) {
      if (filter?.day) chartFrame = "daily";
      else if (filter?.month) chartFrame = "weekly";
      else chartFrame = "monthly";
    }

    let startDate: Date;
    let endDate: Date;

    if (chartFrame === "daily") {
      // Current week (Mon–Sun)
      const current = new Date();
      const dayOfWeek = current.getDay(); // 0 = Sunday
      const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

      startDate = new Date(current);
      startDate.setDate(current.getDate() + diffToMonday);
      startDate.setHours(0, 0, 0, 0);

      endDate = new Date(startDate);
      endDate.setDate(startDate.getDate() + 6);
      endDate.setHours(23, 59, 59, 999);
    } else if (chartFrame === "weekly") {
      startDate = new Date(year, month, 1);
      endDate = new Date(year, month + 1, 0, 23, 59, 59);
    } else if (chartFrame === "monthly") {
      startDate = new Date(year, 0, 1);
      endDate = new Date(year, 11, 31, 23, 59, 59);
    } else {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
    }

    return { startDate, endDate, chartFrame };
  }

  /**
   * Generate readable labels for chart
   */
  private generateLabels(
    startDate: Date,
    endDate: Date,
    chartFrame: string
  ): string[] {
    const labels: string[] = [];

    if (chartFrame === "monthly") {
      let current = new Date(startDate);
      while (current <= endDate) {
        labels.push(
          `${this.getMonthName(current.getMonth() + 1)} ${current.getFullYear()}`
        );
        current.setMonth(current.getMonth() + 1);
      }
    } else if (chartFrame === "weekly") {
      const weekCount = Math.ceil(
        (endDate.getTime() - startDate.getTime()) / (7 * 24 * 60 * 60 * 1000)
      );
      for (let i = 1; i <= weekCount; i++) labels.push(`Week ${i}`);
    } else if (chartFrame === "daily") {
      for (let i = 0; i < 7; i++) {
        const day = new Date(startDate);
        day.setDate(startDate.getDate() + i);
        labels.push(this.getDayName(day.getDay()));
      }
    } else {
      labels.push("No data");
    }

    return labels;
  }

  // ---------------------- 📊 Core Chart Logic ----------------------

  public async generateChartData(params: any): Promise<any> {
    try {
      const { userId, statusList = [], filter = {}, userField = "created_by" } = params;
      const { startDate, endDate, chartFrame } = this.getDateRange(filter);
      const labels = this.generateLabels(startDate, endDate, chartFrame);

      // Dynamic grouping key
      let groupBy;
      if (chartFrame === "daily") {
        groupBy = fn("DATE", col("createdAt"));
      } else if (chartFrame === "weekly") {
        groupBy = fn("YEARWEEK", col("createdAt"), 1);
      } else {
        groupBy = fn(
          "CONCAT",
          fn("YEAR", col("createdAt")),
          literal("'-'"),
          fn("LPAD", fn("MONTH", col("createdAt")), 2, "0")
        );
      }

      const attributes: any[] = [
        [
          groupBy,
          chartFrame === "daily"
            ? "day"
            : chartFrame === "weekly"
              ? "week"
              : "yearMonth",
        ],
        [fn("COUNT", col("id")), "total"],
      ];

      statusList.forEach((status: string) => {
        attributes.push([
          fn(
            "SUM",
            literal(`CASE WHEN status = '${status}' THEN 1 ELSE 0 END`)
          ),
          status,
        ]);
      });

      const dbData = await this.model.findAll({
        where: {
          createdAt: { [Op.between]: [startDate, endDate] },
          [userField]: userId,
        },
        attributes,
        group: [groupBy],
        order: [[groupBy, "ASC"]],
        raw: true,
      });

      const data: Record<string, number[]> = {
        total: Array(labels.length).fill(0),
      };
      statusList.forEach(
        (status: string) => (data[status] = Array(labels.length).fill(0))
      );

      dbData.forEach((item) => {
        let index = -1;

        if (chartFrame === "monthly") {
          const yearMonth = item.yearMonth;
          const [y, m] = yearMonth.split("-");
          const expectedLabel = `${this.getMonthName(parseInt(m))} ${y}`;
          index = labels.indexOf(expectedLabel);
        } else if (chartFrame === "weekly") {
          index = dbData.indexOf(item);
        } else if (chartFrame === "daily") {
          const dateLabel = this.getDayName(new Date(item.day).getDay());
          index = labels.indexOf(dateLabel);
        }

        if (index >= 0 && index < labels.length) {
          data.total[index] = Number(item.total) || 0;
          statusList.forEach((status: string) => {
            data[status][index] = Number(item[status]) || 0;
          });
        }
      });

      return {
        type: `${chartFrame}WiseData`,
        labels,
        data,
        meta: {
          chartFrame,
          year: filter.year || new Date().getFullYear(),
          month: filter.month || new Date().getMonth() + 1,
          range: { startDate, endDate },
        },
      };
    } catch (error) {
      console.error("ChartService Error:", error);
      throw error;
    }
  }

  /**
   * 🍩 Generate Pie Chart Data (e.g., total by status)
   * Works across all modules dynamically.
   */
  public async generatePieChartData(params: any): Promise<any> {
    try {
      const { userId, statusList = [], filter = {}, userField = "created_by" } = params;
      let whereClause: any = {};
      const now = new Date();
      const startDate = filter?.startDate
        ? new Date(filter.startDate)
        : new Date(now.getFullYear(), now.getMonth(), 1);
      const endDate = filter?.endDate
        ? new Date(filter.endDate)
        : new Date(now.getFullYear(), now.getMonth() + 1, 0);

      endDate.setHours(23, 59, 59, 999);
console.log("startDate", startDate, "endDate", endDate);
      whereClause.createdAt = { [Op.between]: [startDate, endDate] };
      whereClause[userField] = userId;
      const attributes: any[] = [[fn("COUNT", col("id")), "total"]];

      statusList.forEach((status: string) => {
        attributes.push([
          fn(
            "SUM",
            literal(`CASE WHEN status = '${status}' THEN 1 ELSE 0 END`)
          ),
          status,
        ]);
      });

      const result = await this.model.findOne({
        where: whereClause,
        attributes,
        raw: true,
      });

      const labels = [...statusList];
      const data = statusList.map((status: string) =>
        Number(result?.[status] || 0)
      );
      return {
        type: "pie",
        labels,
        data,
      };
    } catch (error) {
      console.error("ChartService Pie Error:", error);
      throw error;
    }
  }
}
