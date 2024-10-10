import { Request, Response, Router } from "express";
import { LocationService } from "../services/location.service";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
export class LocationsController {
    protected locationService: LocationService;
    public constructor() {
        this.locationService = new LocationService();
    }
    public async countries(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const countryList = await this.locationService.countryList();
            if(!countryList) {
               return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No countries found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, countryList, "Countries retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }
    public async states(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
       try {
        const country_id = Number(req.params.id);
        const result = await this.locationService.stateList(country_id);
        if(!result) {
          return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No states found");
        }
        return new SuccessResponse(res, HttpStatusCode.OK, result, "States retrieved successfully");
       } catch (error: any) {
        console.log(error);
        return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
       }
    }
    public async cities(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const state_id = Number(req.params.id);
            const result = await this.locationService.cityList(state_id);
            if(!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No cities found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Cities retrieved successfully");
        } catch (error: any) {
            console.log(error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }
}