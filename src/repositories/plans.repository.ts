import Plan from "../models/plan";
import { BaseRepository } from "./base/base.repository";
import { log } from "../config/logger.config";
import { Op } from 'sequelize';
import PlanCheckList from "../models/plan.checklist";
import CheckList from "../models/checklist";
import Group from "../models/group";
import { LIMIT, OFFSET, PlanAllowedFields, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { applyFilters } from "../utils/filters.helper";


export class PlansRepository extends BaseRepository<Plan> {
    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<Plan[] | any> {
        try {
            const whereClause = search
                ? 
                {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { description: { [Op.like]: `%${search}%` } },
                        { label: { [Op.like]: `%${search}%` } },
                    ],
                }
                : 
                {};

            if (filters) {
                applyFilters(filters, whereClause, PlanAllowedFields);
            }

            return await Plan.findAll({
                include: [
                    {
                        model: CheckList,
                        as: 'checklists',
                        attributes: ['id', 'name', 'group_id'],
                        through: { attributes: [] },
                        include: [
                            {
                                model: Group,
                                as: 'group',
                                attributes: ['id', 'name'],
                            },
                        ],
                    },
                ],
                where: whereClause,
                order: [[ sortBy|| SORT_BY, sortOrder || SORT_ORDER]],
                limit: limit || LIMIT,
                offset: offset || OFFSET,
            });
        } catch (error: Error | any) {
            log.error("Error in fetching plans", error);
            throw error;
        }
    }

    public async show(id: number | string): Promise<Plan | any> {
        try {
            const result = await Plan.findOne({
                where: { id, status: 'active' },
                include: [
                    {
                        model: CheckList, as: 'checklists', attributes: ['id', 'name'], through: { attributes: [] }
                    }
                ]
            });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching plan", error);
            throw error;
        }
    }

    public async create(data: any): Promise<Plan | any> {
        const transaction = await Plan.sequelize?.transaction();
        try {
            const result = await Plan.create(data, { transaction });
            if (!result) {
                await transaction?.rollback();
                return false;
            }

            if (result && data.checklists) {
                const planChecklistData = data.checklists.map((checklist: any) => {
                    return {
                        plan_id: result.id,
                        checklist_id: checklist
                    }
                })
               await PlanCheckList.bulkCreate(planChecklistData, { transaction });
            }
            await transaction?.commit();
            return result;
        } catch (error: Error | any) {
            await transaction?.rollback();
            log.error("Error in creating plan", error);
            throw error;
        }
    }
    public async update(id: number, data: any): Promise<Plan | any> {
        const transaction = await Plan.sequelize?.transaction();
        try {
            const result = await Plan.findByPk(id);
            if (!result) {
                await transaction?.rollback();
                return false;
            }
            if (data.checklists) {
                await PlanCheckList.destroy({ where: { plan_id: id } });
                const planChecklistData = data.checklists.map((checklist: any) => {
                    return {
                        plan_id: id,
                        checklist_id: checklist
                    }
                })
                await PlanCheckList.bulkCreate(planChecklistData, { transaction });
            }
            await transaction?.commit();
            await Plan.update(data, { where: { id: id } });
            return await this.show(result.id)
        } catch (error: Error | any) {
            await transaction?.rollback();
            log.error("Error in updating plan", error);
            throw error;
        }
    }
    public async destroy(id: number): Promise<Plan | any> {
        try {
            const result = await Plan.findByPk(id);
            if (!result) {
                return false;
            }
            return await Plan.destroy({ where: { id: id } });
        } catch (error: Error | any) {
            log.error("Error in deleting plan", error);
            throw error;
        }
    }

// public async getSubscriptionPlans(id?: number) {
//     try {
//         const plans = await Plan.findAll({
//             attributes: ['id', 'name', 'is_billing_cycle', 'duration', 'no_of_tickets'],
//             where: id ? { id } : undefined,
//             include: [
//                 {
//                     model: CheckList,
//                     as: 'checklists',
//                     attributes: ['id', 'name', 'group_id'], // Include group_id to structure the hierarchy
//                     through: { attributes: [] }, // Exclude junction table details
//                     include: [
//                         {
//                             model: Group,
//                             as: 'group',
//                             attributes: ['id', 'name'],
//                         },
//                     ],
//                 },
//             ],
//             order: [['id', 'DESC']],
//         });

//         // Transform the data to group checklists under their respective groups
//         const result = plans.map((plan) => {
//             const groupedChecklists = plan.checklists.reduce((acc: { [key: string]: any }, checklist) => {
//                 const groupId = checklist.group?.id;
//                 if (!groupId) return acc;

//                 // Add group if not already in the accumulator
//                 if (!acc[groupId]) {
//                     acc[groupId] = {
//                         id: groupId,
//                         name: checklist.group.name,
//                         checklists: [],
//                     };
//                 }

//                 // Add checklist to the respective group
//                 acc[groupId].checklists.push({
//                     id: checklist.id,
//                     name: checklist.name,
//                 });

//                 return acc;
//             }, {});

//             // Convert grouped checklists object to array
//             const groups = Object.values(groupedChecklists);

//             return {
//                 id: plan.id,
//                 name: plan.name,
//                 is_billing_cycle: plan.is_billing_cycle,
//                 duration: plan.duration,
//                 no_of_tickets: plan.no_of_tickets,
//                 groups,
//             };
//         });

//         return result;
//     } catch (error: any) {
//         log.error("Error in fetching subscription plans", error);
//         throw error;
//     }
// }
    
}