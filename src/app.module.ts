import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BatteryModule } from './battery/battery.module';
import { EngineModule } from './engine/engine.module';
import { ConditionerModule } from './conditioner/conditioner.module';
import { CarModule } from './car/car.module';

@Module({
  imports: [BatteryModule, EngineModule, ConditionerModule, CarModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
