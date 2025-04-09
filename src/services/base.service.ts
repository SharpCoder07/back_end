import { log } from '../config/logger.config';
const { Op } = require('sequelize'); // Sequelize operators

export class BaseService {
    constructor() { }

    static getListByField = async (model: any, searchTerm: string, nameField: string = 'name'): Promise<any> => {
        try {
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