import { log } from '../config/logger.config';
import { Op } from 'sequelize';
import User from '../models/user';

export class BaseService {
    constructor() { }

    static getListByField = async (model: any, searchTerm: string, nameField: string = 'name'): Promise<any> => {
        try {
            if (nameField === 'assigned_to' || nameField === 'created_by' || nameField === 'assigned_by') {
                model = User;
                nameField = 'name';
            }
            const results = await model.findAll({
                where: {
                    [nameField]: {
                        [Op.like]: `%${searchTerm}%`
                    }
                },
                attributes: ['id', nameField],
            });

            return results;
        }
        catch (error: Error | any) {
            log.error("Error in fetching records", error);
            throw new Error(error.message || "Error in fetching records");
        }
    }
}