import  BillingAddress  from "../models/billing.address";
import { AddressService } from "../services/address.service";
import { AddressRepository } from "../repositories/address.repository";
import Customer from "../models/customer";

const addressRepository = new AddressRepository(BillingAddress);
const addressService = new AddressService();  // Pass the repository instance to the service

const createDto = {
        customer_id: 1,
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        zipcode: '100031',
    };

const updateDto = {
        id:1,
        company_id: 1,
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        zipcode: '100031',
    };
describe('AddressService', () => {
    let mockAddressCreate: jest.SpyInstance;
    let mockAddressUpdate: jest.SpyInstance;
    let mockAddressFindAll: jest.SpyInstance;
    let mockAddressDestroy: jest.SpyInstance;
    let mockAddressFindByPk: jest.SpyInstance;

    beforeEach(() => {
        mockAddressCreate = jest.spyOn(BillingAddress, 'create').mockResolvedValue(createDto as any);
        mockAddressUpdate = jest.spyOn(BillingAddress, 'update').mockResolvedValue([1]);
        mockAddressFindAll = jest.spyOn(BillingAddress, 'findAll').mockResolvedValue(updateDto as any);
        mockAddressDestroy = jest.spyOn(BillingAddress, 'destroy').mockResolvedValue(1);
        mockAddressFindByPk = jest.spyOn(BillingAddress, 'findByPk').mockResolvedValue(updateDto as any);

    });
    afterEach(() => {
        jest.restoreAllMocks();
    });

    // Test case for creating billing addresses
    describe('create', () => {
        it('should create multiple billing addresses', async () => {
            const result = await addressService.create('billing', createDto);
            expect(mockAddressCreate).toHaveBeenCalledWith(createDto);
            expect(result).toEqual(createDto);
        });
    });

    describe('update', () => {
        it('should update an existing department entry', async () => {
                const result = await addressService.update('billing', updateDto);
                expect(result).toEqual(1);
                expect(mockAddressUpdate).toHaveBeenCalledWith(updateDto, { where: { id: updateDto.id } });
        });
    });


    describe('show', () => {
        it('should show a billing address by ID', async () => {
            const result = await addressService.show('billing', 1);
            expect(result).toEqual(updateDto);
            expect(mockAddressFindAll).toHaveBeenCalledWith({
                where: { id: 1 },
                attributes: { exclude: ['customer_id', 'createdAt', 'updatedAt', 'status'] },
                include: [
                    {
                        model: Customer,
                        as: 'customer',
                        attributes: ['id', 'company'],
                    },
                ],
            });
        });
    });

    describe('destroy', () => {
        it('should destroy a billing address', async () => {
            const result = await addressService.delete('billing', 1);
            expect(result).toBe(1);
            expect(mockAddressDestroy).toHaveBeenCalledWith({ where: { id: 1 } });

        });
    });
});
