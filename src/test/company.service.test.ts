import Company from "../models/company";
import CompanyService from "../services/company.service";
import CompanyRepository from "../repositories/company.repository";
import { UpdateCompanyDto } from "../dto/company/company.update.dto";
import { CreateCompanyDto } from "../dto/company/company.create.dto";
import { Op } from "sequelize";
import SystemLogs from "../models/system.logs";

const companyRepository = new CompanyRepository();
const companyService = new CompanyService(companyRepository);
const dto: CreateCompanyDto = {
    company: 'Test Company',
    gst_no: 'Test gst_no',
    phone: 'Test Phone',
    group: 'Test group',
    zipcode: 123456,
    city: 'Test City',
    state: 'Test State',
    country: 'Test Country',
    website: 'Test website',
    currency: 'Test Currency',
    address: 'Test Address',
    source: 'Test Source',
    ipAddress: undefined,
    userAgent: undefined,
    user: {
        id: 1
    }
};
const updateDto: UpdateCompanyDto = {
    id: 1,
    company: 'Test Company',
    gst_no: 'Test Email',
    phone: 'Test Phone',
    group: 'Test Address',
    zipcode: 123456,
    city: 'Test City',
    state: 'Test State',
    country: 'Test Country',
    website: 'Test Description',
    currency: 'Test Currency',
    address: 'Test Address',
    source: 'Test Source',
    ipAddress: "127.0.0.1",
    userAgent: undefined,
    user: {
        id: 1
    }
};
const metadata = {
    ipAddress: '127.0.0.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
    userId: 1,
};

describe('CompanyService', () => {
    let mockCompanyCreate: jest.SpyInstance;
    let mockCompanyUpdate: jest.SpyInstance;
    let mockCompanyFindAll: jest.SpyInstance;
    let mockCompanyFindByPk: jest.SpyInstance;
    let mockCompanyDestroy: jest.SpyInstance;
    let mockSystemLogsCreate: jest.SpyInstance;

    beforeEach(() => {
        mockCompanyCreate = jest.spyOn(Company, 'create').mockResolvedValue(dto as any);
        mockCompanyUpdate = jest.spyOn(Company, 'update').mockResolvedValue([1]);
        mockCompanyFindAll = jest.spyOn(Company, 'findAll').mockResolvedValue([]);
        mockCompanyFindByPk = jest.spyOn(Company, 'findByPk').mockResolvedValue(updateDto as any);
        mockCompanyDestroy = jest.spyOn(Company, 'destroy').mockResolvedValue(1);
        mockSystemLogsCreate = jest.spyOn(SystemLogs, 'create').mockResolvedValue(0);
    });
    afterEach(() => {
        jest.restoreAllMocks(); // Restore original implementation after each test
    });
    describe('create', () => {
        it('should create a new company', async () => {
            const result = await companyService.create(dto);
            expect(result).toEqual(dto);
            expect(mockCompanyCreate).toHaveBeenCalledWith(dto);
        });
    })
    describe('update', () => {
        it('should update a company', async () => {
            const result = await companyService.update(Number(updateDto.id), updateDto);
            expect(result).toEqual(updateDto);
            expect(mockCompanyUpdate).toHaveBeenCalledWith({ ...updateDto }, { where: { id: updateDto.id } });
        });
        describe('destroy', () => {
            it('should destroy a company', async () => {
                const result = await companyService.delete(1, updateDto);
                expect(result).toEqual(1);
                expect(mockCompanyDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
            });
        })

    })
    describe('getCompanyTable', () => {
        it('should get company table', async () => {
            mockCompanyFindAll.mockResolvedValue([]);
            const result = await companyService.companyTable('test', 10, 0, 'name', 'asc', '');
            expect(result).toEqual([]);
            expect(mockCompanyFindAll).toHaveBeenCalledWith({
                where: {
                    [Op.or]: [
                        { company: { [Op.like]: `%test%` } },
                        { gst_no: { [Op.like]: `%test%` } },
                        { phone: { [Op.like]: `%test%` } },
                        { website: { [Op.like]: `%test%` } },
                        { groups: { [Op.like]: `%test%` } },
                        { currency: { [Op.like]: `%test%` } },
                        { address: { [Op.like]: `%test%` } },
                        { city: { [Op.like]: `%test%` } },
                        { state: { [Op.like]: `%test%` } },
                        { country: { [Op.like]: `%test%` } },
                        { source: { [Op.like]: `%test%` } },
                    ]
                },
                limit: 10,
                offset: 0,
                order: [['name', 'asc']],
            });
        });
    });
    describe('show', () => {
        it('should show a company', async () => {
            const result = await companyService.show(1);
            expect(result).toEqual(updateDto);
            expect(mockCompanyFindByPk).toHaveBeenCalledWith(1);
        });
    });
})
