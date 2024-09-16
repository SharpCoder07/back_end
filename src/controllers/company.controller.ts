import  CompanyService  from "../services/company.service";
import { Request, Response } from "express";
import { CreateCompanyDto } from "../dtos/company/company.create.dto";
import { UpdateCompanyDto } from "../dtos/company/company.update.dto";
import { HttpStatusCode } from "../shared/httpStatusCode";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";

export class CompanyController {
    constructor(private companyService: CompanyService) {}

    public async index(req: Request, res: Response) {
        try {
            const result = await this.companyService.index();
            res.status(HttpStatusCode.OK).json({ status: true, data:{message:'Companies retrieved successfully'} });
        } catch (error: Error | any) {
            res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data:{message:'Something went wrong', error: error.message} });
        }
    }

    public async show(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const result = await this.companyService.show(Number(id));
            if(!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, data: { message: "Company not found" } });
            }
            res.status(HttpStatusCode.OK).json({ status: true, data: { message: 'Company retrieved successfully', company: result } });
        } catch (error: Error | any) {
            res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { error: error.message, message: "Something went wrong" } });
        }
    }
    public async create(req: Request, res: Response) {
        try {
            const data = plainToClass(CreateCompanyDto, (req.body.data || {}));
            const errors = await validate(data);
            if (errors.length > 0) {
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, errors: errors.map(err => ({ field: err.property, error: err.constraints })) });
            }
            const result = await this.companyService.create(data as any);
            res.status(HttpStatusCode.OK).json({ status: true, data:{ message: "Company created successfully"} });
        } catch (error: Error | any) {
            res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { error: error.message }, message: "Something went wrong" });
        }
    }

    public async update(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const data: UpdateCompanyDto = req.body.data || {};
            const errors = await validate(data);
            if (errors.length > 0) {
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, errors: errors.map(err => ({ field: err.property, error: err.constraints })) });
            }
            const result = await this.companyService.update(Number(id), data as any);
            res.status(HttpStatusCode.OK).json({ status: true, data : {message: "Company updated successfully"} });
        } catch (error:Error | any) {
            res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: error.message, message: "Something went wrong" });
        }
    }

    public async delete(req: Request, res: Response) {
        try {
          const id = Number(req.params.id);
          const result = await this.companyService.delete(id);
          if (!result) {
            return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, data: { message: "Company not found" } });
          } else {
            res.status(HttpStatusCode.OK).json({ status: true, data: { message: "Company deleted successfully" } });
          }
        } catch (error: Error | any) {
          res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { error: error.message, message: "Something went wrong"} });
        }
      }
    public async uploadFile(req: Request, res: Response) {
        try {
            if (!req.file) {
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({
                    status: false,
                    data: { message: 'The file field is required' }
                });
            }
            const response = await this.companyService.uploadFile(req.file.path);
            return res.status(HttpStatusCode.CREATED).send({
                status: true,
                data: { message: "File uploaded successfully", data: response }
            });
        } catch (error) {
            console.error('Error during file upload:', error); // For logging
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).send({
                status: false,
                data: { message: "Something went wrong", error: error instanceof Error ? error.message : 'Unknown error' }
            });
        }
    }
    public async companyTable(req: Request, res: Response) {
        try {
            const { search, limit, offset, sortBy, sortOrder } = req.body || {};
            const result = await this.companyService.companyTable(search, limit ? parseInt(limit) : 10, offset ? parseInt(offset) : 0, sortBy, sortOrder);
            res.status(HttpStatusCode.OK).json({ status: true, data: result });
        } catch (error: Error | any) {
           res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data : { error: error.message}, message: "Something went wrong" });
        }
    }
}