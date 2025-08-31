import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsString,
  Length,
  Matches,
  ValidateNested,
} from 'class-validator';

class AddressDto {
  @ApiProperty({ example: 'Rua das Flores' })
  @IsString()
  street: string;

  @ApiProperty({ example: '123' })
  @IsString()
  number: string;

  @ApiProperty({ example: 'Apto 45', required: false })
  @IsString()
  complement?: string;

  @ApiProperty({ example: 'Centro' })
  @IsString()
  district: string;

  @ApiProperty({ example: 'São Paulo' })
  @IsString()
  city: string;

  @ApiProperty({ example: 'SP' })
  @Length(2, 2)
  state: string;

  @ApiProperty({ example: '12345678' })
  @Matches(/^\d{8}$/)
  zipCode: string;
}

export class CreateClientDto {
  @ApiProperty({ example: 'Raphael Veiga' })
  @IsString()
  name: string;

  @ApiProperty({ example: '2000-01-01' })
  @IsDateString()
  birthDate: string;

  @ApiProperty({ example: '12345678901' })
  @Matches(/^\d{11}$/)
  cpf: string;

  @ApiProperty({ example: '1234567' })
  @IsString()
  rg: string;

  @ApiProperty({ example: '(11)91234-5678' })
  @IsString()
  phone: string;

  @ApiProperty({ type: [AddressDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AddressDto)
  addresses: AddressDto[];
}
