import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCityDto {
  @ApiProperty({
    description: 'City Name',
    example: 'Toronto',
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => {
    if (typeof value === 'string' && value.length > 0) {
      return value.toLocaleUpperCase();
    }
  })
  name: string;
}
