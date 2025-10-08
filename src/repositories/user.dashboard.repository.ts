import { Lead } from "../models/lead";
import User from "../models/user";
import { Sequelize, Op } from "sequelize";

export class UserDashboardRepository {
    public getUserDashboardData = async (filter: any, userId?: any) => {
        try {
            const user = await User.findOne({
            where: { id: userId },
            attributes: [
                'id',
                [Sequelize.fn('COUNT', Sequelize.col('assignor.id')), 'leadsAssignedToYou'],
                [Sequelize.fn('COUNT', Sequelize.col('assignee.id')), 'leadsAssignedByYou'],
                [Sequelize.fn('COUNT', Sequelize.col('createdBy.id')), 'leadsCreatedByYou'],
                [Sequelize.fn('COUNT', Sequelize.literal("CASE WHEN `assignor`.`status` = 'won' THEN 1 ELSE NULL END")), 'wonLeadsAssignedToUser'],
                [Sequelize.fn('COUNT', Sequelize.literal("CASE WHEN `assignee`.`status` = 'won' THEN 1 ELSE NULL END")), 'wonLeadsAssignedByUser'],
                [Sequelize.fn('COUNT', Sequelize.literal("CASE WHEN `assignor`.`status` = 'loss' THEN 1 ELSE NULL END")), 'lostLeadsAssignedToUser'],
                [Sequelize.fn('COUNT', Sequelize.literal("CASE WHEN `assignee`.`status` = 'loss' THEN 1 ELSE NULL END")), 'lostLeadsAssignedByUser'],
            ],
            include: [
                {
                    model: Lead,
                    as: 'assignor',  // Alias for leads assigned to the user
                    attributes: [],  // No need to select other fields
                    required: false,  // Optional, meaning not all users may have leads assigned to them
                },
                {
                    model: Lead,
                    as: 'assignee',  // Alias for leads assigned by the user
                    attributes: [],  // No need to select other fields
                    required: false,  // Optional, meaning not all users may have leads assigned by them
                },
                {
                    model: Lead,
                    as: 'createdBy',
                    attributes: [],  // No need to select other fields
                    required: false,
                },
            ],
            group: ['User.id'],
            raw: true,
            logging: console.log, // Log the SQL query for debugging
        });


        console.log("user", user);
        return {
            message: "User dashboard data fetched successfully",
            filterApplied: filter,
            user: user
        };
        } catch (error:any) {
            console.error("Error fetching user dashboard data:", error);
            throw error;
        }
    }
}