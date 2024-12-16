import  ShippingAddress  from "../models/shipping.address";
import { AddressService } from "../services/address.service";
import { AddressRepository } from "../repositories/address.repository";
import  Company  from "../models/company";
import Customer from "../models/customer";

const addressRepository = new AddressRepository(ShippingAddress);
const addressService = new AddressService();  // Pass the repository instance to the service

const createDto =  {
        company_id: 1,
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        zipcode: '100031',
    };

const updateDto = {
        id: 1,
        customer_id: 1,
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
        mockAddressCreate = jest.spyOn(ShippingAddress, 'bulkCreate').mockResolvedValue(createDto as any);
        mockAddressUpdate = jest.spyOn(ShippingAddress, 'update').mockResolvedValue([updateDto] as any);
        mockAddressFindAll = jest.spyOn(ShippingAddress, 'findAll').mockResolvedValue(updateDto as any);
        mockAddressDestroy = jest.spyOn(ShippingAddress, 'destroy').mockResolvedValue(1);
        mockAddressFindByPk = jest.spyOn(ShippingAddress, 'findByPk').mockResolvedValue(updateDto as any);

    });
    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        it('should create multiple shipping addresses', async () => {
            const result = await addressService.create('shipping', createDto);
            expect(result).toEqual(createDto);
            expect(mockAddressCreate).toHaveBeenCalledWith(createDto);
        });
    });

    describe('update', () => {
        it('should update an existing department entry', async () => {
            const result = await addressService.update('shipping', updateDto);
            expect(result).toEqual(updateDto);
            expect(mockAddressUpdate).toHaveBeenCalledWith({ ...updateDto }, { where: { id: updateDto.id } });
        });
    });

    describe('show', () => {
        it('should show a shipping address by ID', async () => {
            const result = await addressService.show('shipping', 1);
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

    // Test case for deleting a shipping address
    describe('destroy', () => {
        it('should destroy a shipping address', async () => {
            const result = await addressService.delete('shipping', 1);
            console.log('result: ', result);
            expect(result).toBe(1);
            expect(mockAddressDestroy).toHaveBeenCalledWith({ where: { id: 1 } });

        });
    });
});
