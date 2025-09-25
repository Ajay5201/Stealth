import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { City, citySchema } from './entity/city.entity';
import { CityController } from './controller/city.controller';
import { CityRepository } from './repository/city.repository';
import { CityService } from './service/city.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: City.name, schema: citySchema }])],
  controllers: [CityController],
  providers: [CityService, CityRepository],
  exports: [CityService],
})
export class CityModule {}
