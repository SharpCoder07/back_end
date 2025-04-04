    import { IsString, IsOptional, IsIn } from "class-validator"

    export class ChangeLeadStatusDto {
        @IsString()
        @IsOptional()
        @IsIn(['call-done','follow-up','in-progress','invalid','loss','mail-done','no-action','on-hold','price-awaited','quotation-shared','won'],
            { message: 'The status must be one of the following: Call Done, Follow Up, In Progress, Invalid, Loss, Mail Done, No Action, On Hold, Price Awaited, Quotation Shared, or Won.' }
        )
        status?: string
    }