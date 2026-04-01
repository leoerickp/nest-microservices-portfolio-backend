import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ExperiencesService } from './experiences.service';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ExperienceMSG } from '../common/constants/rabbitMQ.enum';

@Controller()
export class ExperiencesController {
  constructor(private readonly experiencesService: ExperiencesService) { }

  @MessagePattern(ExperienceMSG.CREATE)
  create(@Payload() createExperienceDto: CreateExperienceDto) {
    return this.experiencesService.create(createExperienceDto);
  }

  @MessagePattern(ExperienceMSG.FIND_ALL)
  findAll(@Payload() args: any) {
    return this.experiencesService.findAll(args.pagination);
  }

  @MessagePattern(ExperienceMSG.FIND_ONE)
  findOne(@Payload() id: string) {
    return this.experiencesService.findOne(id);
  }

  @MessagePattern(ExperienceMSG.UPDATE)
  update(@Payload() updateExperienceDto: UpdateExperienceDto) {
    return this.experiencesService.update(updateExperienceDto.id, updateExperienceDto);
  }

  @MessagePattern(ExperienceMSG.DELETE)
  remove(@Payload() id: string) {
    return this.experiencesService.remove(id);
  }
  @MessagePattern(ExperienceMSG.SEED)
  seed(@Payload() user: any) {
    return this.experiencesService.seed(user);
  }
}
