import { Injectable } from '@nestjs/common';

@Injectable()
export class BatteryService {
    powerSupply() {
        return 'Bettry is supplying power to the car';
    }   
}
