import  ChecklistRepository  from '../repositories/checklists.repository';

export class CheckListService {
    private checklistRepository = new ChecklistRepository();
    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string) {
      try {
        console.log('search', search, limit, offset, sortBy, sortOrder);
        return await this.checklistRepository.index(search, limit, offset, sortBy, sortOrder);
      } catch (error: Error | any) {
        throw new Error(error.message);
      }
    }
    public async create(data: any) {
        try {
            return await this.checklistRepository.create(data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any) {
        try {
            return await this.checklistRepository.update(id, data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async show(id: number) {
        try {
            return await this.checklistRepository.show(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async delete(id: number) {
        try {
            return await this.checklistRepository.delete(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
}