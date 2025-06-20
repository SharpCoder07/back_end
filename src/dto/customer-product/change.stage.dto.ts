import { IsEnum, IsNotEmpty } from "class-validator";

export class ChangeCustomerOrderStageDto {
    @IsNotEmpty({ message: 'The stage field is required.' })
    @IsEnum(['no-action', 'intent-received', 'lost', 'call-not-answered', 'upgrade', 'po-received', 'payment-received'], { message: 'The stage must be one of: no-action, intent-received, lost, call-not-answered, upgrade, po-received, payment-received' })
    stage!: string;
}