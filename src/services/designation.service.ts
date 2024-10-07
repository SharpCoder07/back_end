import { DesignationUpdateDto } from "../dtos/designation/designation.update.dto";
import { DesignationRepository } from "../repositories/designation.repository";

export class DesignationService {
    constructor(private readonly designationRepository: DesignationRepository) { }

    public async index() {
        return await this.designationRepository.index();

    }

    public async show(id: number | any) {
        return await this.designationRepository.show(id);

    }

    public async create(data: any) {
        return await this.designationRepository.create(data);

    }

    public async update(id: number | any, designationUpdateDto: DesignationUpdateDto) {
        return await this.designationRepository.update(id, designationUpdateDto);

    }

    public async delete(id: number | any) {
        return await this.designationRepository.delete(id);
    }
    public async designationTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return await this.designationRepository.designationTable(search, limit, offset, sortBy, sortOrder, filters);
    }
    public async designationList() {
        return await this.designationRepository.designationList();
    }
}
