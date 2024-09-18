import { ShippingAddress } from "../models/shipping.address";
import { AddressService } from "../services/address.service";
import { AddressRepository } from "../repositories/address.repository";
import { CreateShippingDto } from "../dtos/address/create.shipping.dto";
import { UpdateShippingDto } from "../dtos/address/update.shipping.dto";

// Create instances of the service and repository
const addressRepository = new AddressRepository(ShippingAddress);
const addressService = new AddressService();  // Pass the repository instance to the service

// Mock DTOs for creating and updating shipping addresses
const dtoArray: CreateShippingDto[] = [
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

const updateDto: UpdateShippingDto[] = [
    {
        id: 1,
        company_id: 1,
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        zipcode: '100031',
    },
    {
        id: 2,
        company_id: 1,
        address: '456 Elm St',
        city: 'Los Angeles',
        state: 'CA',
        country: 'USA',
        zipcode: '900021',
    },
];

describe('AddressService', () => {
    let mockAddressCreate: jest.SpyInstance;
    let mockAddressUpdate: jest.SpyInstance;
    let mockAddressFindAll: jest.SpyInstance;
    let mockAddressFindByPk: jest.SpyInstance;
    let mockAddressDestroy: jest.SpyInstance;

    beforeEach(() => {
        mockAddressCreate = jest.spyOn(ShippingAddress, 'bulkCreate').mockResolvedValue(dtoArray as any);
        mockAddressUpdate = jest.spyOn(ShippingAddress, 'update').mockResolvedValue([1, updateDto] as any);
        mockAddressFindAll = jest.spyOn(ShippingAddress, 'findAll').mockResolvedValue([]);
        mockAddressFindByPk = jest.spyOn(ShippingAddress, 'findByPk').mockResolvedValue(updateDto[0] as any);
        mockAddressDestroy = jest.spyOn(ShippingAddress, 'destroy').mockResolvedValue(1);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    // Test case for creating shipping addresses
    // describe('create', () => {
    //     it('should create multiple shipping addresses', async () => {
    //         // Call the create method with the payload
    //         const result = await addressService.create('shipping', dtoArray);

    //         // Verify that the service method was called with the expected arguments
    //         expect(mockAddressCreate).toHaveBeenCalledWith(dtoArray);

    //         // Check that the result is as expected
    //         expect(result).toEqual(dtoArray);
    //     });
    // });

    // Test case for updating shipping addresses
    describe('update', () => {
        it('should update multiple shipping addresses', async () => {
            const result = await addressService.update('shipping', updateDto);
    
            expect(mockAddressUpdate).toHaveBeenCalledWith(
                { address: '123 Main St', city: 'New York', state: 'NY', country: 'USA', zipcode: '100031' },
                { where: { id: 1 } }
            );
            expect(mockAddressUpdate).toHaveBeenCalledWith(
                { address: '456 Elm St', city: 'Los Angeles', state: 'CA', country: 'USA', zipcode: '900021' },
                { where: { id: 2 } }
            );
    
            expect(result).toEqual(updateDto);
        });
    });

    // Test case for showing a shipping address
    describe('show', () => {
        it('should show a shipping address by ID', async () => {
            const result = await addressService.show('shipping', 1);

            // Verify that the correct address is returned
            expect(result).toEqual(updateDto);

            // Verify the findByPk method was called with the correct ID
            expect(mockAddressFindByPk).toHaveBeenCalledWith(updateDto);
        });
    });

    // Test case for deleting a shipping address
    describe('destroy', () => {
        it('should destroy a shipping address', async () => {
            const result = await addressService.delete('shipping', 1);

            // Expect the result to be the ID of the deleted record
            expect(result).toEqual(1);

            // Verify the destroy method was called with the correct ID
            expect(mockAddressDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });
});
