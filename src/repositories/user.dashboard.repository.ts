import { Op } from "sequelize";
import { AnonymousTicket } from "../models/anonymous.ticket";
import { ProductTicket } from "../models/product.ticket";
import { SubscriptionTicket } from "../models/subscription.ticket";
import CallLogs from "../models/call.logs";
import Customer from "../models/customer";
import CustomerProduct from "../models/customer.product";
import FieldVisit from "../models/field.visit";
import { Lead } from "../models/lead";
import { Profiling } from "../models/profiling";
import Reply from "../models/reply";

export class UserDashboardRepository {

    public getUserDashboardData = async (filter: any, userId?: any) => {
        try {
            const dateFilter = filter?.startDate && filter?.endDate ? {
                createdAt: { [Op.between]: [filter.startDate, filter.endDate] }
            } : {};

            // Get all counts in parallel
            const [
                leadsData,
                anonTicketsData,
                prodTicketsData,
                subTicketsData,
                callsCount,
                customersCount,
                ordersCount,
                fieldVisitsData,
                profilingsData,
                repliesCount
            ] = await Promise.all([
                this.getLeadsCounts(userId, dateFilter),
                this.getTicketsCountsByType(AnonymousTicket, userId, dateFilter),
                this.getTicketsCountsByType(ProductTicket, userId, dateFilter),
                this.getTicketsCountsByType(SubscriptionTicket, userId, dateFilter),
                CallLogs.count({ where: { called_by: userId, ...dateFilter } }),
                Customer.count({ where: { created_by: userId, ...dateFilter } }),
                CustomerProduct.count({ where: { created_by: userId, ...dateFilter } }),
                this.getFieldVisitsCounts(userId, dateFilter),
                this.getProfilingsCounts(userId, dateFilter),
                Reply.count({ where: { replier_id: userId, ...dateFilter } })
            ]);
            console.log('prodTicketsData', prodTicketsData);
            return {
                // Leads
                leadsAssignedToYou: leadsData.assignedTo,
                leadsAssignedByYou: leadsData.assignedBy,
                leadsCreatedByYou: leadsData.createdBy,
                wonLeadsAssignedToUser: leadsData.wonAssignedTo,
                wonLeadsAssignedByUser: leadsData.wonAssignedBy,
                wonLeadsCreatedByUser: leadsData.wonCreatedBy,
                lostLeadsAssignedToUser: leadsData.lostAssignedTo,
                lostLeadsAssignedByUser: leadsData.lostAssignedBy,
                lostLeadsCreatedByUser: leadsData.lostCreatedBy,

                // Anonymous Tickets
                anonTicketsAssignedTo: {
                    total: anonTicketsData?.assignedTo?.total,
                    open: anonTicketsData?.assignedTo?.open,
                    closed: anonTicketsData?.assignedTo?.closed,
                    inProgress: anonTicketsData?.assignedTo?.inProgress,
                    highPriority: anonTicketsData?.assignedTo?.highPriority,
                    lowPriority: anonTicketsData?.assignedTo?.lowPriority,
                },
                anonTicketsAssignedBy: {
                    total: anonTicketsData?.assignedBy?.total,
                    open: anonTicketsData?.assignedBy?.open,
                    closed: anonTicketsData?.assignedBy?.closed,
                    inProgress: anonTicketsData?.assignedBy?.inProgress,
                    highPriority: anonTicketsData?.assignedBy?.highPriority,
                    lowPriority: anonTicketsData?.assignedBy?.lowPriority,
                },
                anonTicketsCreated: {
                    total: anonTicketsData?.createdBy?.total,
                    open: anonTicketsData?.createdBy?.open,
                    closed: anonTicketsData?.createdBy?.closed,
                    inProgress: anonTicketsData?.createdBy?.inProgress,
                    highPriority: anonTicketsData?.createdBy?.highPriority,
                    lowPriority: anonTicketsData?.createdBy?.lowPriority,
                },

                // Product Tickets
                prodTicketsAssignedTo: {
                    total: prodTicketsData?.assignedTo?.total,
                    open: prodTicketsData?.assignedTo?.open,
                    closed: prodTicketsData?.assignedTo?.closed,
                    inProgress: prodTicketsData?.assignedTo?.inProgress,
                    highPriority: prodTicketsData?.assignedTo?.highPriority,
                    lowPriority: prodTicketsData?.assignedTo?.lowPriority,
                },
                prodTicketsAssignedBy: {
                    total: prodTicketsData?.assignedBy?.total,
                    open: prodTicketsData?.assignedBy?.open,
                    closed: prodTicketsData?.assignedBy?.closed,
                    inProgress: prodTicketsData?.assignedBy?.inProgress,
                    highPriority: prodTicketsData?.assignedBy?.highPriority,
                    lowPriority: prodTicketsData?.assignedBy?.lowPriority,
                },
                prodTicketsCreated: {
                    total: prodTicketsData?.createdBy?.total,
                    open: prodTicketsData?.createdBy?.open,
                    closed: prodTicketsData?.createdBy?.closed,
                    inProgress: prodTicketsData?.createdBy?.inProgress,
                    highPriority: prodTicketsData?.createdBy?.highPriority,
                    lowPriority: prodTicketsData?.createdBy?.lowPriority,
                },

                // Subscription Tickets
                subTicketsAssignedTo: {
                    total: subTicketsData?.assignedTo?.total,
                    open: subTicketsData?.assignedTo?.open,
                    closed: subTicketsData?.assignedTo?.closed,
                    inProgress: subTicketsData?.assignedTo?.inProgress,
                    highPriority: subTicketsData?.assignedTo?.highPriority,
                    lowPriority: subTicketsData?.assignedTo?.lowPriority
                },
                subTicketsAssignedBy: {
                    total: subTicketsData?.assignedBy?.total,
                    open: subTicketsData?.assignedBy?.open,
                    closed: subTicketsData?.assignedBy?.closed,
                    inProgress: subTicketsData?.assignedBy?.inProgress,
                    highPriority: subTicketsData?.assignedBy?.highPriority,
                    lowPriority: subTicketsData?.assignedBy?.lowPriority
                },
                subTicketsCreated: {
                    total: subTicketsData?.createdBy?.total,
                    open: subTicketsData?.createdBy?.open,
                    closed: subTicketsData?.createdBy?.closed,
                    inProgress: subTicketsData?.createdBy?.inProgress,
                    highPriority: subTicketsData?.createdBy?.highPriority,
                    lowPriority: subTicketsData?.createdBy?.lowPriority
                },

                // Other counts
                callsMadeByYou: callsCount,
                customersCreatedByYou: customersCount,
                customerOrdersCreatedByYou: ordersCount,

                // Field Visits
                fieldVisitsAssignedToYou: fieldVisitsData.assignedTo,
                fieldVisitsAssignedByYou: fieldVisitsData.assignedBy,
                fieldVisitsCreatedByYou: fieldVisitsData.createdBy,

                // Profilings
                profilingsAssignedToYou: profilingsData.assignedTo,
                profilingsAssignedByYou: profilingsData.assignedBy,
                profilingsCreatedByYou: profilingsData.createdBy,
                profilingFvAssignedByYou: profilingsData.fvAssignedBy,
                profilingFvAssignedToYou: profilingsData.fvAssignedTo,

                // Replies
                repliesOnAnonTicketsByYou: repliesCount
            };
        } catch (error: any) {
            console.error("Error fetching user dashboard data:", error);
            throw error;
        }
    };

    // --------------------- Helper Methods ---------------------

    private getLeadsCounts = async (userId: any, dateFilter: any) => {
        const [
            assignedTo, assignedBy, createdBy,
            wonAssignedTo, wonAssignedBy, lostAssignedTo, lostAssignedBy,
            wonCreatedBy, lostCreatedBy
        ] = await Promise.all([
            Lead.count({ where: { assigned_to: userId, ...dateFilter } }),
            Lead.count({ where: { assigned_by: userId, ...dateFilter } }),
            Lead.count({ where: { created_by: userId, ...dateFilter } }),
            Lead.count({ where: { assigned_to: userId, status: 'won', ...dateFilter } }),
            Lead.count({ where: { assigned_by: userId, status: 'won', ...dateFilter } }),
            Lead.count({ where: { assigned_to: userId, status: 'loss', ...dateFilter } }),
            Lead.count({ where: { assigned_by: userId, status: 'loss', ...dateFilter } }),
            Lead.count({ where: { created_by: userId, status: 'won', ...dateFilter } }),
            Lead.count({ where: { created_by: userId, status: 'loss', ...dateFilter } })
        ]);

        return { assignedTo, assignedBy, createdBy, wonAssignedTo, wonAssignedBy, lostAssignedTo, lostAssignedBy, wonCreatedBy, lostCreatedBy };
    };

    private getFieldVisitsCounts = async (userId: any, dateFilter: any) => {
        const [assignedTo, assignedBy, createdBy] = await Promise.all([
            FieldVisit.count({ where: { assigned_to: userId, ...dateFilter } }),
            FieldVisit.count({ where: { assigned_by: userId, ...dateFilter } }),
            FieldVisit.count({ where: { created_by: userId, ...dateFilter } })
        ]);
        return { assignedTo, assignedBy, createdBy };
    };

    private getProfilingsCounts = async (userId: any, dateFilter: any) => {
        const [assignedTo, assignedBy, createdBy, fvAssignedBy, fvAssignedTo] = await Promise.all([
            Profiling.count({ where: { assigned_to: userId, ...dateFilter } }),
            Profiling.count({ where: { assigned_by: userId, ...dateFilter } }),
            Profiling.count({ where: { created_by: userId, ...dateFilter } }),
            Profiling.count({ where: { fv_assigned_by: userId, ...dateFilter } }),
            Profiling.count({ where: { fv_assigned_to: userId, ...dateFilter } })
        ]);
        return { assignedTo, assignedBy, createdBy, fvAssignedBy, fvAssignedTo };
    };

    // ----------------- Generic Tickets Count -----------------
    private getTicketsCountsByType = async (Model: any, userId: any, dateFilter: any) => {
        const roles = ["created_by", "assigned_to", "assigned_by"];
        const statuses = ["open", "closed", "in-progress"];
        const priorities = ["high", "low"];

        const counts: any = {};

        for (const role of roles) {
            const key =
                role === "created_by" ? "createdBy" :
                    role === "assigned_to" ? "assignedTo" :
                        "assignedBy";

            counts[key] = {};

            // ✅ Total tickets for this role
            counts[key].total = await Model.count({
                where: { [role]: userId, ...dateFilter },
            });

            // ✅ Status counts
            for (const status of statuses) {
                const graphQLStatus = status === "in-progress" ? "inProgress" : status;
                counts[key][graphQLStatus] = await Model.count({
                    where: { [role]: userId, status, ...dateFilter },
                });
            }

            // ✅ Priority counts
            for (const priority of priorities) {
                const keyName = `${priority}Priority`;
                counts[key][keyName] = await Model.count({
                    where: { [role]: userId, priority, ...dateFilter },
                });
            }
        }

        return counts;
    };

}
