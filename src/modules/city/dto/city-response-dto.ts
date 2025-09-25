import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';

export class CityResponseDto {
  @ApiProperty({
    description: 'City name',
    example: 'Toronto',
  })
  @Expose()
  name: string;

  @ApiProperty({
    description: 'City Id',
    example: 'UUID',
  })
  @Expose()
  @Transform(({ obj }) => obj._id.toString())
  id: string;
}
