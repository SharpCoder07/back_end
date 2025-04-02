import { GatepassCreateDto } from './gatepass.create.dto';

export class GatepassUpdateDto extends GatepassCreateDto {
    id!: number;
}