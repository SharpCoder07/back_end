import { IBaseModel } from "../repositories/interfaces/base.model.interface";
import { Op, fn, col, literal } from "sequelize";

export interface CountParams {
  userId: number;
  filter?: any;
  statusList?: string[];
  type: "week" | "month";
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

  /**
   * Compute start & end date based on filters
   */
  private getDateRange(filter: any): {
    startDate: Date;
    endDate: Date;
    chartFrame: string;
  } {
    const now = new Date();

    // 🧠 Fallback to current year & month
    const year = filter?.year ? parseInt(filter.year) : now.getFullYear();
    const month = filter?.month ? parseInt(filter.month) - 1 : now.getMonth();

    // 🧭 Auto-detect frame if not specified
    let chartFrame = filter?.chartFrame;
    if (!chartFrame) {
      chartFrame = filter?.month ? "weekly" : "monthly";
    }

    let startDate: Date;
    let endDate: Date;

    if (chartFrame === "weekly") {
      // Specific month of a year
      startDate = new Date(year, month, 1);
      endDate = new Date(year, month + 1, 0, 23, 59, 59);
    } else if (chartFrame === "monthly") {
      // Entire year
      startDate = new Date(year, 0, 1);
      endDate = new Date(year, 11, 31, 23, 59, 59);
    } else {
      // 🛡 Future support: fallback to current month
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
    } else {
      labels.push("No data");
    }

    return labels;
  }

  // ---------------------- 📊 Core Chart Logic ----------------------

  public async generateChartData(params: any): Promise<any> {
    try {
      const { userId, statusList = [], filter = {} } = params;

      // 1️⃣ Get date range & chart frame
      const { startDate, endDate, chartFrame } = this.getDateRange(filter);

      // 2️⃣ Generate labels
      const labels = this.generateLabels(startDate, endDate, chartFrame);

      // 3️⃣ Define groupBy clause dynamically
      const groupBy =
        chartFrame === "weekly"
          ? fn("YEARWEEK", col("createdAt"), 1)
          : fn(
              "CONCAT",
              fn("YEAR", col("createdAt")),
              literal("'-'"),
              fn("LPAD", fn("MONTH", col("createdAt")), 2, "0")
            );

      const attributes: any[] = [
        [groupBy, chartFrame === "weekly" ? "week" : "yearMonth"],
        [fn("COUNT", col("id")), "total"],
      ];

      // Add status-specific aggregates
      statusList.forEach((status: string) => {
        attributes.push([
          fn(
            "SUM",
            literal(`CASE WHEN status = '${status}' THEN 1 ELSE 0 END`)
          ),
          status,
        ]);
      });

      // 4️⃣ Query the database
      const dbData = await this.model.findAll({
        where: {
          createdAt: { [Op.between]: [startDate, endDate] },
          created_by: userId,
        },
        attributes,
        group: [groupBy],
        order: [[groupBy, "ASC"]],
        raw: true,
      });

      // 5️⃣ Build base data object
      const data: Record<string, number[]> = {
        total: Array(labels.length).fill(0),
      };
      statusList.forEach(
        (status: string) => (data[status] = Array(labels.length).fill(0))
      );

      // 6️⃣ Map DB results → chart labels
      dbData.forEach((item) => {
        let index = -1;

        if (chartFrame === "monthly") {
          const yearMonth = item.yearMonth;
          const [y, m] = yearMonth.split("-");
          const expectedLabel = `${this.getMonthName(parseInt(m))} ${y}`;
          index = labels.indexOf(expectedLabel);
        } else if (chartFrame === "weekly") {
          index = dbData.indexOf(item); // simplified mapping for week order
        }

        if (index >= 0 && index < labels.length) {
          data.total[index] = Number(item.total) || 0;
          statusList.forEach((status: string) => {
            data[status][index] = Number(item[status]) || 0;
          });
        }
      });

      // 7️⃣ Return structured result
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
}
