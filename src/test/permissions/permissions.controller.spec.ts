import { PermissionsController } from "../../controllers/permissions.controller";

const controller = new PermissionsController();

describe('PermissionsController', () => {
    afterEach(() => {
        jest.resetAllMocks();
    });
    afterAll(() => {
        jest.restoreAllMocks();
    });
    describe('get() GET /permission', () => {
        test('Should be return permission[] list', async () => {


        });
    });

    describe('store() POST /permission', () => {
        test('Should be store permission', async () => {

        });
    });
    test('Should be validation error when required field is missing', async () => {

    });
    test('Should be unknown error', async () => {


    });
});

describe('update() PUT /permission/:id', () => {

});
test('Should be validation error when required field is missing', async () => {


});
test('Should be unknown error', async () => {


});