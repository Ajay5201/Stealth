import { Injectable, NotFoundException } from '@nestjs/common';
import { CityRepository } from '../repository/city.repository';

import { plainToInstance } from 'class-transformer';
import { CityResponseDto } from '../dto/city-response-dto';
import { CreateCityDto } from '../dto/create-city-dto';
import { UpdateCityDto } from '../dto/update-city-dto';

@Injectable()
export class CityService {
  constructor(private readonly cityRepository: CityRepository) {}

  async create(createCityDto: CreateCityDto): Promise<CityResponseDto> {
    const city = await this.cityRepository.create(createCityDto);
    return plainToInstance(CityResponseDto, city, { excludeExtraneousValues: true });
  }

  async findAll(): Promise<CityResponseDto[]> {
    const cities = await this.cityRepository.findAll();
    return plainToInstance(CityResponseDto, cities, { excludeExtraneousValues: true });
  }

  async findOne(id: string): Promise<CityResponseDto> {
    const city = await this.cityRepository.findOne(id);
    if (!city) throw new NotFoundException(`City with ID "${id}" not found`);
    return plainToInstance(CityResponseDto, city, { excludeExtraneousValues: true });
  }

  async update(id: string, updateCityDto: UpdateCityDto): Promise<CityResponseDto> {
    const city = await this.cityRepository.update(id, updateCityDto);
    if (!city) throw new NotFoundException(`City with ID "${id}" not found`);
    return plainToInstance(CityResponseDto, city, { excludeExtraneousValues: true });
  }

  async remove(id: string): Promise<CityResponseDto> {
    const city = await this.cityRepository.remove(id);
    if (!city) throw new NotFoundException(`City with ID "${id}" not found`);
    return plainToInstance(CityResponseDto, city, { excludeExtraneousValues: true });
  }
}
