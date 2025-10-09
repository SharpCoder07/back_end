import { AnonymousTicket } from "../models/anonymous.ticket";
import CallLogs from "../models/call.logs";
import Customer from "../models/customer";
import CustomerProduct from "../models/customer.product";
import FieldVisit from "../models/field.visit";
import { Lead } from "../models/lead";
import { ProductTicket } from "../models/product.ticket";
import { Profiling } from "../models/profiling";
import Reply from "../models/reply";
import { SubscriptionTicket } from "../models/subscription.ticket";
import {  Op } from "sequelize";

export class UserDashboardRepository {

    public getUserDashboardData = async (filter: any, userId?: any) => {
        try {
            // Build date filter conditions if provided
            const dateFilter = filter?.startDate && filter?.endDate ? {
                createdAt: {
                    [Op.between]: [filter.startDate, filter.endDate]
                }
            } : {};

            // Execute counts in parallel for better performance
            const [
                leadsData,
                anonymousTicketsData,
                productTicketsData,
                subscriptionTicketsData,
                callsCount,
                customersCount,
                ordersCount,
                fieldVisitsData,
                profilingsData,
                repliesCount
            ] = await Promise.all([
                // Leads counts
                this.getLeadsCounts(userId, dateFilter),

                // Anonymous Tickets counts
                this.getTicketsCounts(AnonymousTicket, userId, dateFilter),

                // Product Tickets counts
                this.getTicketsCounts(ProductTicket, userId, dateFilter),

                // Subscription Tickets counts
                this.getTicketsCounts(SubscriptionTicket, userId, dateFilter),

                // Call logs count
                CallLogs.count({
                    where: { called_by: userId, ...dateFilter }
                }),

                // Customers count
                Customer.count({
                    where: { created_by: userId, ...dateFilter }
                }),

                // Customer orders count
                CustomerProduct.count({
                    where: { created_by: userId, ...dateFilter }
                }),

                // Field visits counts
                this.getFieldVisitsCounts(userId, dateFilter),

                // Profilings counts
                this.getProfilingsCounts(userId, dateFilter),

                // Replies count
                Reply.count({
                    where: { replier_id: userId, ...dateFilter }
                })
            ]);

            const dashboardData = {
                // Leads
                leadsAssignedToYou: leadsData.assignedTo,
                leadsAssignedByYou: leadsData.assignedBy,
                leadsCreatedByYou: leadsData.createdBy,
                wonLeadsAssignedToUser: leadsData.wonAssignedTo,
                wonLeadsAssignedByUser: leadsData.wonAssignedBy,
                lostLeadsAssignedToUser: leadsData.lostAssignedTo,
                lostLeadsAssignedByUser: leadsData.lostAssignedBy,

                // Anonymous Tickets
                anonTicketsAssignedTo: anonymousTicketsData.assignedTo,
                anonTicketsAssignedBy: anonymousTicketsData.assignedBy,
                anonTicketsCreated: anonymousTicketsData.createdBy,

                // Product Tickets
                prodTicketsAssignedTo: productTicketsData.assignedTo,
                prodTicketsAssignedBy: productTicketsData.assignedBy,
                prodTicketsCreated: productTicketsData.createdBy,

                // Subscription Tickets
                subTicketsAssignedTo: subscriptionTicketsData.assignedTo,
                subTicketsAssignedBy: subscriptionTicketsData.assignedBy,
                subTicketsCreated: subscriptionTicketsData.createdBy,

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
            console.log("dashboardData", dashboardData);
            return {
                leadsAssignedToYou: dashboardData.leadsAssignedToYou,
                leadsAssignedByYou: dashboardData.leadsAssignedByYou,
                leadsCreatedByYou: dashboardData.leadsCreatedByYou,
                wonLeadsAssignedToUser: dashboardData.wonLeadsAssignedToUser,
                wonLeadsAssignedByUser: dashboardData.wonLeadsAssignedByUser,
                lostLeadsAssignedToUser: dashboardData.lostLeadsAssignedToUser,
                lostLeadsAssignedByUser: dashboardData.lostLeadsAssignedByUser,
                anonTicketsAssignedTo: dashboardData.anonTicketsAssignedTo,
                anonTicketsAssignedBy: dashboardData.anonTicketsAssignedBy,
                anonTicketsCreated: dashboardData.anonTicketsCreated,
                prodTicketsAssignedTo: dashboardData.prodTicketsAssignedTo,
                prodTicketsAssignedBy: dashboardData.prodTicketsAssignedBy,
                prodTicketsCreated: dashboardData.prodTicketsCreated,
                subTicketsAssignedTo: dashboardData.subTicketsAssignedTo,
                subTicketsAssignedBy: dashboardData.subTicketsAssignedBy,
                subTicketsCreated: dashboardData.subTicketsCreated,
                callsMadeByYou: dashboardData.callsMadeByYou,
                customersCreatedByYou: dashboardData.customersCreatedByYou,
                customerOrdersCreatedByYou: dashboardData.customerOrdersCreatedByYou,
                fieldVisitsAssignedToYou: dashboardData.fieldVisitsAssignedToYou,
                fieldVisitsAssignedByYou: dashboardData.fieldVisitsAssignedByYou,
                profilingFvAssignedByYou: dashboardData.profilingFvAssignedByYou,
                profilingFvAssignedToYou: dashboardData.profilingFvAssignedToYou,
                repliesOnAnonTicketsByYou: dashboardData.repliesOnAnonTicketsByYou,
            };
        } catch (error: any) {
            console.error("Error fetching user dashboard data:", error);
            throw error;
        }
    };

    // Helper methods for cleaner code

    private getLeadsCounts = async (userId: any, dateFilter: any) => {
        const [assignedTo, assignedBy, createdBy, wonAssignedTo, wonAssignedBy, lostAssignedTo, lostAssignedBy] = await Promise.all([
            Lead.count({ where: { assigned_to: userId, ...dateFilter } }),
            Lead.count({ where: { assigned_by: userId, ...dateFilter } }),
            Lead.count({ where: { created_by: userId, ...dateFilter } }),
            Lead.count({ where: { assigned_to: userId, status: 'won', ...dateFilter } }),
            Lead.count({ where: { assigned_by: userId, status: 'won', ...dateFilter } }),
            Lead.count({ where: { assigned_to: userId, status: 'loss', ...dateFilter } }),
            Lead.count({ where: { assigned_by: userId, status: 'loss', ...dateFilter } })
        ]);

        return { assignedTo, assignedBy, createdBy, wonAssignedTo, wonAssignedBy, lostAssignedTo, lostAssignedBy };
    };

    private getTicketsCounts = async (Model: any, userId: any, dateFilter: any) => {
        const [assignedTo, assignedBy, createdBy] = await Promise.all([
            Model.count({ where: { assigned_to: userId, ...dateFilter } }),
            Model.count({ where: { assigned_by: userId, ...dateFilter } }),
            Model.count({ where: { created_by: userId, ...dateFilter } })
        ]);

        return { assignedTo, assignedBy, createdBy };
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

}