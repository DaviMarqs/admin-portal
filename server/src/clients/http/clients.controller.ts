import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ClientsService } from '../app/clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@UseGuards(JwtAuthGuard)
@Controller('clients')
export class ClientsController {
  constructor(private readonly service: ClientsService) {}

  @Get()
  list(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('q') q?: string,
  ) {
    return this.service.paginate(+page, +limit, q);
  }
  @Get(':id')
  get(@Param('id') id: number) {
    return this.service.findById(+id);
  }
  @Post()
  create(@Body() dto: CreateClientDto) {
    return this.service.create(dto);
  }
  @Put(':id')
  update(@Param('id') id: number, @Body() dto: UpdateClientDto) {
    return this.service.update(+id, dto);
  }
  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.service.remove(+id);
  }

  @Get(':id/addresses')
  listAddresses(@Param('id') id: number) {
    return this.service.listAddresses(+id);
  }
  @Post(':id/addresses')
  addAddress(@Param('id') id: number, @Body() addr: any) {
    return this.service.addAddress(+id, addr);
  }
  @Put(':id/addresses/:addrId')
  updAddress(
    @Param('id') id: number,
    @Param('addrId') aid: number,
    @Body() addr: any,
  ) {
    return this.service.updateAddress(+id, +aid, addr);
  }
  @Delete(':id/addresses/:addrId')
  delAddress(@Param('id') id: number, @Param('addrId') aid: number) {
    return this.service.removeAddress(+id, +aid);
  }
}
