// utils/errorFormatter.ts

interface FormattedError {
    field: string;
    message: string;
}

export function formatValidationErrors(errors: any[]): FormattedError[] {
    return errors.map((error: any) => {
        const { property, constraints } = error;

        let message = '';
        if (constraints) {
            if (constraints.isLength) {
                message = constraints.isLength;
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
