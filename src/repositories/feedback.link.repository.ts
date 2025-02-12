import { BaseRepository } from "./base.repository";
import FeedbackLink from "../models/feedback.link";
import { log } from "../config/logger.config";
import Customer from "../models/customer";
import Product from "../models/product";

export class FeedbackLinkRepository extends BaseRepository<FeedbackLink> {

    public async index(): Promise<FeedbackLink[] | null> {
        try {
            return await FeedbackLink.findAll({
                include: [{ model: Customer, as: 'customer', attributes: ['id', 'company'] },
                { model: Product, as: 'product', attributes: ['id', 'name'] }]
            });
        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository index method", error);
            throw new Error(error);
        }
    }

    public async show(id: number): Promise<FeedbackLink | any> {
        try {
            const result = await FeedbackLink.findByPk(id, {
                include: [{ model: Customer, as: 'customer', attributes: ['id', 'company'] },
                { model: Product, as: 'product', attributes: ['id', 'name'] }]
            });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository show method", error);
            throw new Error(error);
        }
    }
    public async create(data: any): Promise<FeedbackLink | any> {
        try {
            const result = await FeedbackLink.create(data);
            if (!result) {
                return false;
            }
            return this.show(result.id);
        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository create method", error);
            throw new Error(error);
        }
    }
    public async update(id: number, data: any): Promise<FeedbackLink | any> {
        try {
            const result = await FeedbackLink.findByPk(id);
            if (!result) {
                return false;
            }
            await FeedbackLink.update(data, { where: { id } });
            return this.show(id);
        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository update method", error);
            throw new Error(error);
        }
    }
    public async destroy(id: number): Promise<FeedbackLink | any> {
        try {
            const result = await FeedbackLink.findByPk(id);
            if (!result) {
                return false;
            }
            await FeedbackLink.destroy({ where: { id } });
            return this.show(id);
        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository destroy method", error);
            throw new Error(error);
        }
    }

    public checkValidUrl = async(data: any): Promise<any> => {
        try {
            return await FeedbackLink.findOne({ where: { link: data.link, product_id: data.product_id, status:'active' } });
        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository checkValidUrl method", error);
            throw new Error(error);
        }
    }

    public checkAcitveUrl = async(data: any): Promise<any> => {
        try {
            const result =  await FeedbackLink.findOne({ where: { customer_id: data.customer_id, product_id: data.product_id, status:'active' } });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository checkAcitveUrl method", error);
            throw new Error(error);
        }
    }
}