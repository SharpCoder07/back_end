import { Lead } from "../../models/lead";
import { MetricsHelper } from "./metrics.helper";
import { MetricsProvider } from "./metrics.interface";
import { Op } from "sequelize";

export class LeadMetrics implements MetricsProvider {
  async getMetrics(whereClause: any = {}) {
    // Default: current month
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const finalWhere = {
      createdAt: { [Op.between]: [firstDay, lastDay] }, // default filter
      ...whereClause, // override with any provided filter
    };

    // Count total, won, and lost leads
    const [totalLeads, leadsWon, leadsLost] = await Promise.all([
      Lead.count({ where: finalWhere }),
      Lead.count({ where: { status: "won", ...finalWhere } }),
      Lead.count({ where: { status: "loss", ...finalWhere } }),
    ]);

    // Fetch only source and status for chart
    const leads = await Lead.findAll({
      where: finalWhere,
      attributes: ["source", "status"],
      raw: true,
    });

    // Extract unique sources and statuses
    const leadSources = Array.from(new Set(leads.map((l) => l.source)));
    const leadStatuses = Array.from(new Set(leads.map((l) => l.status)));

    // Initialize counts per source
    const leadCounts = leadSources.map((source) => ({
      source,
      counts: leadStatuses.map(() => 0),
    }));

    // Fill counts dynamically
    for (const lead of leads) {
      const sourceIndex = leadCounts.findIndex((l) => l.source === lead.source);
      const statusIndex = leadStatuses.indexOf(lead.status);
      if (sourceIndex >= 0 && statusIndex >= 0) {
        leadCounts[sourceIndex].counts[statusIndex] += 1;
      }
    }

    return {
      totalLeads,
      leadsWon,
      leadsLost,
      leadSources,
      leadStatuses,
      leadCounts, // [{source, counts}]
      weeklyLeadChartData: await MetricsHelper.getWeeklyData(Lead, whereClause),
    };
  }
}
