import { Injectable } from '@nestjs/common';
import { BatteryService } from 'src/battery/battery.service';



@Injectable()
export class EngineService {
    constructor(private readonly batteryService:BatteryService) {}
    startEngine() {
        //Check if the battery is supplying power to the car

        return `${this.batteryService.powerSupply()} and the engine is starting...`;
    }
}
