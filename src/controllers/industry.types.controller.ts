import { IndustryTypeService } from "../services/industry.type.service";
import { Request, Response } from "express";
import { log } from "../config/logger.config";
import { validate } from "class-validator";
import { CreateIndustryTypeDto } from "../dto/industry-type/create.industry.type.dto";
import { UpdateIndustryTypeDto } from "../dto/industry-type/update.industry.type.dto";
import { plainToClass } from "class-transformer";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { HttpStatusCode } from "../utils/http.status.code";
import { LIMIT } from "../utils/enum.data";

export class IndustryTypesController {
  private industryTypeService: IndustryTypeService;

  constructor() {
    this.industryTypeService = new IndustryTypeService();
  }

  public getAll = async (
    req: Request,
    res: Response
  ): Promise<SuccessResponse | ErrorResponse | any> => {
    try {
      const { search, limit, offset, sortBy, sortOrder, filters } =
        req.query || {};
      const result = await this.industryTypeService.getAll(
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
          "No Industry type found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        result,
        "Industry Types retrieved successfully"
      );
    } catch (error: any) {
      return new ErrorResponse(
        res,
        HttpStatusCode.INTERNAL_SERVER_ERROR,
        [],
        "Something went wrong"
      );
    }
  };

  public show = async (
    req: Request,
    res: Response
  ): Promise<SuccessResponse | ErrorResponse | any> => {
    try {
      const industryTypeId = req.params.id;
      const industryType = await this.industryTypeService.show(industryTypeId);
      if (!industryType) {
        return new ErrorResponse(
          res,
          HttpStatusCode.NOT_FOUND,
          [],
          "Industry type not found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        industryType,
        "Industry type retrieved successfully"
      );
    } catch (error: any) {
      log.error("Error retrieving industry type:", error);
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
      const dto = plainToClass(CreateIndustryTypeDto, data);
      const errors = await validate(dto);
      if (errors.length > 0) {
        return new ValidationErrorResponse(
          res,
          HttpStatusCode.UNPROCESSABLE_ENTITY,
          errors
        );
      }
      const industryType = await this.industryTypeService.create(dto);
      return new SuccessResponse(
        res,
        HttpStatusCode.CREATED,
        industryType,
        "Industry type created successfully"
      );
    } catch (error: any) {
      log.error("Error creating industry type:", error);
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
      const industryTypeId = req.params.id;
      const data = req.body.data || {};
      const updateDto = plainToClass(UpdateIndustryTypeDto, data);
      const errors = await validate(updateDto);
      if (errors.length > 0) {
        return new ValidationErrorResponse(
          res,
          HttpStatusCode.UNPROCESSABLE_ENTITY,
          errors,
          "Validation errors occurred"
        );
      }
      const updatedIndustryType = await this.industryTypeService.update(
        industryTypeId,
        updateDto
      );
      if (!updatedIndustryType) {
        return new ErrorResponse(
          res,
          HttpStatusCode.NOT_FOUND,
          [],
          "Industry type not found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        updatedIndustryType,
        "Industry type updated successfully"
      );
    } catch (error: any) {
      log.error("Error updating industry type:", error);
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
      const industryTypeId = req.params.id;
      const deletedIndustryType =
        await this.industryTypeService.delete(industryTypeId);
      if (!deletedIndustryType) {
        return new ErrorResponse(
          res,
          HttpStatusCode.NOT_FOUND,
          [],
          "Industry type not found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        deletedIndustryType,
        "Industry type deleted successfully"
      );
    } catch (error: any) {
      log.error("Error deleting industry type:", error);
      return new ErrorResponse(
        res,
        HttpStatusCode.INTERNAL_SERVER_ERROR,
        [],
        error.message
      );
    }
  };

  public industryTypeList = async (
    req: Request,
    res: Response
  ): Promise<SuccessResponse | ErrorResponse> => {
    try {
      const result = await this.industryTypeService.listAll();
      if (!result) {
        return new ErrorResponse(
          res,
          HttpStatusCode.NOT_FOUND,
          [],
          "Industry type list not found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        result,
        "Industry Type list retrieved successfully"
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
