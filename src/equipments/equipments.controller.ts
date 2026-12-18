import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  CreateEquipmentSchema,
  UpdateEquipmentSchema,
  QueryEquipmentSchema,
  SearchEquipmentSchema,
  type CreateEquipmentDto,
  type UpdateEquipmentDto,
  type QueryEquipmentDto,
  type SearchEquipmentDto,
} from './schemas/equipment.schema.js';
import { EquipmentsService } from './equipments.service.js';

@Controller('v1/equipments') 
export class EquipmentsController { 
  constructor(private readonly equipmentsService: EquipmentsService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryEquipmentSchema))
    query: QueryEquipmentDto,
  ) {
    return this.equipmentsService.findAll(query); // 
  }

  // ต้องอยู่ก่อน @Get(':id') เสมอ
  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchEquipmentSchema))
    query: SearchEquipmentDto,
  ) {
    return this.equipmentsService.search(query.q);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @Body(new ZodValidationPipe(CreateEquipmentSchema)) dto: CreateEquipmentDto,
  ) {
    return this.equipmentsService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateEquipmentSchema)) dto: UpdateEquipmentDto,
  ) {
    return this.equipmentsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    this.equipmentsService.remove(id);
  }
}