import { CompanyTypeService } from "../services/company.type.service";
import { Request, Response } from "express";
import { log } from "../config/logger.config";
import { validate } from "class-validator";
import { CreateCompanyTypeDto } from "../dto/company-type/create.company.type.dto";
import { UpdateCompanyTypeDto } from "../dto/company-type/update.company.type.dto";
import { plainToClass } from "class-transformer";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { HttpStatusCode } from "../utils/http.status.code";
import { LIMIT } from "../utils/enum.data";

export class CompanyTypesController {
  private companyTypeService: CompanyTypeService;

  constructor() {
    this.companyTypeService = new CompanyTypeService();
  }

  public getAll = async (
    req: Request,
    res: Response
  ): Promise<SuccessResponse | ErrorResponse | any> => {
    try {
      const { search, limit, offset, sortBy, sortOrder, filters } =
        req.query || {};
      const result = await this.companyTypeService.getAll(
        search as string,
        limit ? parseInt(limit as string) : LIMIT,
        offset ? parseInt(offset as string) : 0,
        sortBy as string,
        sortOrder as string,
        filters as any
      );
      if (!result) {
        return new ErrorResponse(
          res,
          HttpStatusCode.NOT_FOUND,
          [],
          "No Company type found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        result,
        "Company type retrieved successfully"
      );
    } catch (error: any) {
      log.error("Error retrieving company type:", error);
      return new ErrorResponse(
        res,
        HttpStatusCode.INTERNAL_SERVER_ERROR,
        [],
        error.message
      );
    }
  };

  public show = async (
    req: Request,
    res: Response
  ): Promise<SuccessResponse | ErrorResponse | any> => {
    try {
      const companyTypeId = req.params.id;
      const companyType = await this.companyTypeService.show(companyTypeId);
      if (!companyType) {
        return new ErrorResponse(
          res,
          HttpStatusCode.NOT_FOUND,
          [],
          "Company type not found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        companyType,
        "Company type retrieved successfully"
      );
    } catch (error: any) {
      log.error("Error retrieving company type:", error);
      return new ErrorResponse(
        res,
        HttpStatusCode.INTERNAL_SERVER_ERROR,
        [],
        error.message
      );
    }
  };

  public create = async (
    req: Request,
    res: Response
  ): Promise<
    SuccessResponse | ValidationErrorResponse | ErrorResponse | any
  > => {
    try {
      const data = req.body.data || {};
      const dto = plainToClass(CreateCompanyTypeDto, data);
      const errors = await validate(dto);
      if (errors.length > 0) {
        return new ValidationErrorResponse(
          res,
          HttpStatusCode.UNPROCESSABLE_ENTITY,
          errors
        );
      }
      const companyType = await this.companyTypeService.create(dto);
      return new SuccessResponse(
        res,
        HttpStatusCode.CREATED,
        companyType,
        "Company type created successfully"
      );
    } catch (error: any) {
      log.error("Error creating company type:", error);
      return new ErrorResponse(
        res,
        HttpStatusCode.INTERNAL_SERVER_ERROR,
        [],
        error.message
      );
    }
  };

  public update = async (
    req: Request,
    res: Response
  ): Promise<
    SuccessResponse | ValidationErrorResponse | ErrorResponse | any
  > => {
    try {
      const companyTypeId = req.params.id;
      const data = req.body.data || {};
      const updateDto = plainToClass(UpdateCompanyTypeDto, data);
      const errors = await validate(updateDto);
      if (errors.length > 0) {
        return new ValidationErrorResponse(
          res,
          HttpStatusCode.UNPROCESSABLE_ENTITY,
          errors,
          "Validation errors occurred"
        );
      }
      const updatedCompanyType = await this.companyTypeService.update(
        companyTypeId,
        updateDto
      );
      if (!updatedCompanyType) {
        return new ErrorResponse(
          res,
          HttpStatusCode.NOT_FOUND,
          [],
          "Company type not found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        updatedCompanyType,
        "Company type updated successfully"
      );
    } catch (error: any) {
      log.error("Error updating company type:", error);
      return new ErrorResponse(
        res,
        HttpStatusCode.INTERNAL_SERVER_ERROR,
        [],
        error.message
      );
    }
  };
  public delete = async (
    req: Request,
    res: Response
  ): Promise<SuccessResponse | ErrorResponse | any> => {
    try {
      const companyTypeId = req.params.id;
      const deletedCompanyType =
        await this.companyTypeService.delete(companyTypeId);
      if (!deletedCompanyType) {
        return new ErrorResponse(
          res,
          HttpStatusCode.NOT_FOUND,
          [],
          "Company type not found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        deletedCompanyType,
        "Company type deleted successfully"
      );
    } catch (error: any) {
      log.error("Error deleting company type:", error);
      return new ErrorResponse(
        res,
        HttpStatusCode.INTERNAL_SERVER_ERROR,
        [],
        error.message
      );
    }
  };

  public companyTypeList = async (
    req: Request,
    res: Response
  ): Promise<SuccessResponse | ErrorResponse> => {
    try {
      const result = await this.companyTypeService.listAll();
      if (!result) {
        return new ErrorResponse(
          res,
          HttpStatusCode.NOT_FOUND,
          [],
          "Company type list not found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        result,
        "Company Type list retrieved successfully"
      );
    } catch (error: Error | any) {
      return new ErrorResponse(
        res,
        HttpStatusCode.INTERNAL_SERVER_ERROR,
        [],
        error.message
      );
    }
  };



}
