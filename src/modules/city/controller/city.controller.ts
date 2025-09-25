import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { CityService } from '../service/city.service';
import { CreateCityDto } from '../dto/create-city-dto';
import { UpdateCityDto } from '../dto/update-city-dto';
import { ROUTES } from 'src/constants/route.constants';
import { ApiBody, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import {
  ApiSuccessArrayResponse,
  ApiSuccessObjectResponse,
} from 'src/common/decorators/api-response.decorators';
import { City } from '../entity/city.entity';
import { CityResponseDto } from '../dto/city-response-dto';

@ApiTags('City')
@Controller(ROUTES.CITY.CONTROLLER)
export class CityController {
  constructor(private readonly cityService: CityService) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new city',
  })
  @ApiBody({ type: CreateCityDto, description: 'City name for creation' })
  @ApiSuccessObjectResponse(CityResponseDto, { description: 'City successfully created' })
  create(@Body() createCityDto: CreateCityDto) {
    return this.cityService.create(createCityDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get All City',
  })
  @ApiSuccessArrayResponse(CityResponseDto, {
    description: 'List of cities successfully retrieved',
  })
  findAll() {
    return this.cityService.findAll();
  }

  @Get(ROUTES.CITY.GET_BY_ID)
  @ApiOperation({
    summary: 'Get City by ID',
    description: 'Retrieves a specific City by their ID',
  })
  @ApiParam({
    name: 'id',
    description: 'City ID',
    example: '60d21b4667d0d8992e610c85',
  })
  @ApiSuccessObjectResponse(CityResponseDto, {
    description: 'city successfully retrieved',
  })
  findOne(@Param('id') id: string) {
    return this.cityService.findOne(id);
  }

  @Put(ROUTES.CITY.UPDATE_BY_ID)
  @ApiOperation({
    summary: 'Update City by ID',
    description: 'Update a specific City by their ID',
  })
  @ApiParam({
    name: 'id',
    description: 'City ID',
    example: '60d21b4667d0d8992e610c85',
  })
  @ApiSuccessObjectResponse(CityResponseDto, {
    description: 'city successfully Update',
  })
  update(@Param('id') id: string, @Body() updateCityDto: UpdateCityDto) {
    return this.cityService.update(id, updateCityDto);
  }

  @Delete(ROUTES.CITY.DELETE_BY_ID)
  @ApiOperation({
    summary: 'Delete City by ID',
    description: 'Delete a specific City by their ID',
  })
  @ApiParam({
    name: 'id',
    description: 'City ID',
    example: '60d21b4667d0d8992e610c85',
  })
  @ApiSuccessObjectResponse(City, {
    description: 'city successfully Delete',
  })
  remove(@Param('id') id: string) {
    return this.cityService.remove(id);
  }
}
