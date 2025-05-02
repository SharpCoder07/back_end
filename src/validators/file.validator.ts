import { ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments } from "class-validator";

@ValidatorConstraint({ name: "file", async: false })
export class FileValidator implements ValidatorConstraintInterface {
  validate(file: any, args: ValidationArguments) {
    if (!file || typeof file !== "object") return false;

    const allowedMimeTypes = [
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
      "application/vnd.ms-excel",       // .xls
      "application/octet-stream",       // generic binary, often used in older uploads
      "application/kset",               // uncommon
      "text/csv",                       // ✅ CSV support
      "application/csv",                // ✅ CSV support
      "text/plain"                      // ✅ Sometimes CSV comes with this type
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
