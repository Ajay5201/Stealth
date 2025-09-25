import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { City, CityDocument } from '../entity/city.entity';
import { CreateCityDto } from '../dto/create-city-dto';
import { UpdateCityDto } from '../dto/update-city-dto';

@Injectable()
export class CityRepository {
  constructor(@InjectModel(City.name) private cityModel: Model<CityDocument>) {}

  async create(createCityDto: CreateCityDto): Promise<City> {
    const city = new this.cityModel(createCityDto);
    return city.save();
  }

  async findAll(): Promise<City[]> {
    return this.cityModel.find().exec();
  }

  async findOne(id: string): Promise<City | null> {
    return this.cityModel.findById(id).exec();
  }

  async update(id: string, updateCityDto: UpdateCityDto): Promise<City | null> {
    return this.cityModel.findByIdAndUpdate(id, updateCityDto, { new: true }).exec();
  }

  async remove(id: string): Promise<City | null> {
    return this.cityModel.findByIdAndDelete(id).exec();
  }
}
