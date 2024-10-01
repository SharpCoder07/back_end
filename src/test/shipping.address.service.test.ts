import { ShippingAddress } from "../models/shipping.address";
import { AddressService } from "../services/address.service";
import { AddressRepository } from "../repositories/address.repository";
import { CreateShippingDto } from "../dtos/address/create.shipping.dto";
import { UpdateShippingDto } from "../dtos/address/update.shipping.dto";
import { Company } from "../models/company";

// Create instances of the service and repository
const addressRepository = new AddressRepository(ShippingAddress);
const addressService = new AddressService();  // Pass the repository instance to the service

// Mock DTOs for creating and updating shipping addresses
const createDtoArray = [
    {
        company_id: 1,
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        zipcode: '100031',
    },
    {
        company_id: 1,
        address: '456 Elm St',
        city: 'Los Angeles',
        state: 'CA',
        country: 'USA',
        zipcode: '900021',
    },
];

const updateDtoArray: UpdateShippingDto = {
    id: 1,
    company_id: 1,
    address: '456 Elm St',
    city: 'Los Angeles',
    state: 'CA',
    country: 'USA',
    zipcode: '900021',
};

describe('AddressService', () => {
    let mockAddressCreate: jest.SpyInstance;
    let mockAddressUpdate: jest.SpyInstance;
    let mockAddressFindAll: jest.SpyInstance;
    let mockAddressDestroy: jest.SpyInstance;
    let mockAddressFindByPk: jest.SpyInstance;

    beforeEach(() => {
        mockAddressCreate = jest.spyOn(ShippingAddress, 'bulkCreate').mockResolvedValue(createDtoArray as any);
        mockAddressUpdate = jest.spyOn(ShippingAddress, 'update').mockResolvedValue([updateDtoArray] as any);
        mockAddressFindAll = jest.spyOn(ShippingAddress, 'findAll').mockResolvedValue(updateDtoArray as any);
        mockAddressDestroy = jest.spyOn(ShippingAddress, 'destroy').mockResolvedValue(1);
        mockAddressFindByPk = jest.spyOn(ShippingAddress, 'findByPk').mockResolvedValue(updateDtoArray[0] as any);

    });
    afterEach(() => {
        jest.restoreAllMocks();
    });

    // Test case for creating shipping addresses
    describe('create', () => {
        it('should create multiple shipping addresses', async () => {
            // Call the create method with the payload
            const result = await addressService.create('shipping', createDtoArray);

            // Verify that the service method was called with the expected arguments
            expect(mockAddressCreate).toHaveBeenCalledWith(createDtoArray);

            // Check that the result is as expected
            expect(result).toEqual(createDtoArray);
        });
    });

    // Test case for updating shipping addresses
    // Test case for updating shipping addresses
    describe('update', () => {
        it('should update an existing department entry', async () => {
            // Call update method
            const result = await addressService.update('shipping', updateDtoArray);
    
            // Expect the result to equal the updated object
            expect(result).toEqual([updateDtoArray]);
            expect(mockAddressUpdate).toHaveBeenCalledWith(
                {
                    id: 1,
                    company_id: 1,
                    address: '456 Elm St',
                    city: 'Los Angeles',
                    state: 'CA',
                    country: 'USA',
                    zipcode: '900021'
                },
                { where: { id: 1 } }
            );
        });
    });
    


    // Test case for showing a shipping address
    describe('show', () => {
        it('should show a shipping address by ID', async () => {
            const result = await addressService.show('shipping', 1);
            // Verify that the correct address is returned
            expect(result).toEqual(updateDtoArray);

            // Verify the findByPk method was called with the correct ID
            expect(mockAddressFindAll).toHaveBeenCalledWith({
                where: { company_id: 1 },
                attributes: { exclude: ['company_id', 'createdAt', 'updatedAt', 'status'] },
                include: [
                    {
                        model: Company,
                        as: 'company',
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
            // Expect the result to be the ID of the deleted record
            expect(result).toBe(1);

            // Verify the destroy method was called with the correct ID
            expect(mockAddressDestroy).toHaveBeenCalledWith({ where: { id: 1 } });

        });
    });
});
