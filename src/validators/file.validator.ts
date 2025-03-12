import { ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments } from "class-validator";

@ValidatorConstraint({ name: "file", async: false })
export class FileValidator implements ValidatorConstraintInterface {
  validate(file: any, args: ValidationArguments) {
    if (!file || typeof file !== "object") return false;

    const allowedMimeTypes = [
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-excel",
      "application/octet-stream",
      "application/kset",
    ];

    if (!allowedMimeTypes.includes(file.mimetype)) {
      return false;
    }

    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      return false;
    }

    return true;
  }

  defaultMessage(args: ValidationArguments) {
    return "Invalid file. Please upload a valid Excel file (.xlsx or .xls, max size: 5MB).";
  }
}
