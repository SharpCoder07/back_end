import { SourceService } from "../services/source.service";
import { Request, Response } from "express";
import { log } from "../config/logger.config";
import { validate } from "class-validator";
import { CreateSourceDto } from "../dto/source/create.source.dto";
import { UpdateSourceDto } from "../dto/source/update.source.dto";
import { plainToClass } from "class-transformer";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { HttpStatusCode } from "../utils/http.status.code";
import { LIMIT } from "../utils/enum.data";

export class SourceController {
  private sourceService: SourceService;

  constructor() {
    this.sourceService = new SourceService();
  }

  public getAll = async (
    req: Request,
    res: Response
  ): Promise<SuccessResponse | ErrorResponse | any> => {
    try {
      const { search, limit, offset, sortBy, sortOrder, filters } =
        req.query || {};
      const result = await this.sourceService.getAll(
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
          "No source found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        result,
        "Source retrieved successfully"
      );
    } catch (error: any) {
      log.error("Error retrieving source:", error);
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
      const SourceId = req.params.id;
      const source = await this.sourceService.show(SourceId);
      if (!source) {
        return new ErrorResponse(
          res,
          HttpStatusCode.NOT_FOUND,
          [],
          "Source not found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        source,
        "Source retrieved successfully"
      );
    } catch (error: any) {
      log.error("Error retrieving source:", error);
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
      const dto = plainToClass(CreateSourceDto, data);
      const errors = await validate(dto);
      if (errors.length > 0) {
        return new ValidationErrorResponse(
          res,
          HttpStatusCode.UNPROCESSABLE_ENTITY,
          errors
        );
      }
      const source = await this.sourceService.create(dto);
      return new SuccessResponse(
        res,
        HttpStatusCode.CREATED,
        source,
        "Source created successfully"
      );
    } catch (error: any) {
      log.error("Error creating source:", error);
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
      const SourceId = req.params.id;
      const data = req.body.data || {};
      const updateDto = plainToClass(UpdateSourceDto, data);
      const errors = await validate(updateDto);
      if (errors.length > 0) {
        return new ValidationErrorResponse(
          res,
          HttpStatusCode.UNPROCESSABLE_ENTITY,
          errors,
          "Validation errors occurred"
        );
      }
      const updatedSource = await this.sourceService.update(
        SourceId,
        updateDto
      );
      if (!updatedSource) {
        return new ErrorResponse(
          res,
          HttpStatusCode.NOT_FOUND,
          [],
          "Source not found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        updatedSource,
        "Source updated successfully"
      );
    } catch (error: any) {
      log.error("Error updating source:", error);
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
      const SourceId = req.params.id;
      const deletedSource =
        await this.sourceService.delete(SourceId);
      if (!deletedSource) {
        return new ErrorResponse(
          res,
          HttpStatusCode.NOT_FOUND,
          [],
          "Source not found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        deletedSource,
        "Source deleted successfully"
      );
    } catch (error: any) {
      log.error("Error deleting source:", error);
      return new ErrorResponse(
        res,
        HttpStatusCode.INTERNAL_SERVER_ERROR,
        [],
        error.message
      );
    }
  };

  public sourceList = async (
    req: Request,
    res: Response
  ): Promise<SuccessResponse | ErrorResponse> => {
    try {
      const result = await this.sourceService.listAll();
      if (!result) {
        return new ErrorResponse(
          res,
          HttpStatusCode.NOT_FOUND,
          [],
          "Source list not found"
        );
      }
      return new SuccessResponse(
        res,
        HttpStatusCode.OK,
        result,
        "Source list retrieved successfully"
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
