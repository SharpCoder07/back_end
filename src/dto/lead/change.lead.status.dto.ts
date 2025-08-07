    import { IsString, IsIn, MaxLength, ValidateIf, IsNotEmpty } from "class-validator"

    export class ChangeLeadStatusDto {
        @IsString()
        @IsNotEmpty({ message: 'The status field is required' })
        @IsIn(['call-done','follow-up','in-progress','invalid','loss','mail-done','no-action','on-hold','price-awaited','quotation-shared','won', 'enquiry-received'],
            { message: 'The status must be one of the following: Call Done, Follow Up, In Progress, Invalid, Loss, Mail Done, No Action, On Hold, Price Awaited, Quotation Shared, Enquiry Received or Won.' }
        )
        status?: string

        @ValidateIf((o) => o.status === 'invalid')
        @IsString()
        @MaxLength(255, { message: 'The reason must be at most 255 characters long' })
        reason!: string
    }