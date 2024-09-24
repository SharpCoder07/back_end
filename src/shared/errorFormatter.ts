interface FormattedError {
    field: string;
    message: string;
}

export function formatValidationErrors(errors: any[]): FormattedError[] {
    return errors.map((error: any) => {
        const { property, constraints } = error;
        let message = '';
        console.log(constraints);
        if (constraints) {
            if (constraints.isLength) {
                message = constraints.isLength;
            }
            else if(constraints.MinLength) {
                message = constraints.MinLength;
            }
            else if(constraints.MaxLength) {
                message = constraints.MaxLength;
            }
            else if(constraints.isNotEmpty) {
                message = constraints.isNotEmpty;
            }
            else if(constraints.IsArray) {
                message = constraints.IsArray;
            }
            else if(constraints.minLength) {
                message = constraints.minLength;
            }
            else if(constraints.IsCompanyExistsConstraint) {
                message = constraints.IsCompanyExistsConstraint;
            }
            else if(constraints.isNumber) {
                message = constraints.isNumber;
            }
            else if(constraints.IsEntityExistsConstraint) {
                message = constraints.IsEntityExistsConstraint;
            } else if (constraints.isInt) {
                message = constraints.isInt;
            } else if (constraints.maxLength) {
                message = constraints.maxLength;
            } else if (constraints.isDate) {
                message = constraints.isDate;
            }
            if (constraints.IsUniqueConstraint) {
                message = constraints.IsUniqueConstraint;
            }
        }

        return {
            field: property,
            message: message,
        };
    });
}
