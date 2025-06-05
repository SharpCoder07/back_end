import { BaseRepository } from "./base.repository";
import FieldVisit from "../models/field.visit";
import { log } from "../config/logger.config";

export class FieldVisitRepository extends BaseRepository<FieldVisit> {
    constructor() {
        super();
    }

    public async findAll(attributes?: any[]): Promise<FieldVisit[]> {
        try {
            const fieldVisits = await FieldVisit.findAll();
            return fieldVisits;
        } catch (error: any) {
            console.error("Error in getting field visit", error);
            log.error("Error in getting field visit", error);
            throw error;

        }
    }

    public async get(id: string | number): Promise<FieldVisit | null> {
        try {
            const fieldVisit = await FieldVisit.findByPk(id);
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in getting field visit", error);
            log.error("Error in getting field visit", error);
            throw error;
        }
    }

    public async getByUserId(id: number | string): Promise<FieldVisit | null> {
        try {
            const fieldVisit = await FieldVisit.findOne({ where: { user_id: id } });
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in getting field visit", error);
            log.error("Error in getting field visit", error);
            throw error;
        }
    }

    public async create(data: any): Promise<FieldVisit | any> {
        try {
            const fieldVisit = await FieldVisit.create(data);
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in creating field visit", error);
            log.error("Error in creating field visit", error);
            throw error;
        }
    }

    public async update(id: string | number, data: any): Promise<FieldVisit | any> {
        try {
            const fieldVisit = await FieldVisit.update(data, { where: { id } });
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in updating field visit", error);
            log.error("Error in updating field visit", error);
            throw error;
        }
    }

    public async delete(id: string | number): Promise<FieldVisit | any> {
        try {
            const fieldVisit = await FieldVisit.destroy({ where: { id } });
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in deleting field visit", error);
            log.error("Error in deleting field visit", error);
            throw error;
        }
    }
}