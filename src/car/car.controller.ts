import { Controller, Get } from '@nestjs/common';
import { EngineService } from 'src/engine/engine.service';
import { ConditionerService } from 'src/conditioner/conditioner.service';

@Controller('car')
export class CarController {
    constructor(
        private readonly engineService: EngineService,
        private readonly conditionerService: ConditionerService
    ) { }

    // الميثود لازم تكون جوه الكلاس
    @Get()
    move() {
        return [
            this.engineService.startEngine(),
            this.conditionerService.conditionerOn()
        ];
    }
}