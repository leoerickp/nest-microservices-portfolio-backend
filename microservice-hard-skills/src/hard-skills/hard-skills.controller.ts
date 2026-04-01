import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { HardSkillsService } from './hard-skills.service';
import { CreateHardSkillDto } from './dto/create-hard-skill.dto';
import { UpdateHardSkillDto } from './dto/update-hard-skill.dto';
import { HardSkillMSG } from '../common/constants/rabbitMQ.enum';

@Controller()
export class HardSkillsController {
  constructor(private readonly hardSkillsService: HardSkillsService) { }

  @MessagePattern(HardSkillMSG.CREATE)
  create(@Payload() createHardSkillDto: CreateHardSkillDto) {
    return this.hardSkillsService.create(createHardSkillDto);
  }

  @MessagePattern(HardSkillMSG.FIND_ALL)
  findAll(@Payload() args: any) {
    return this.hardSkillsService.findAll(args.pagination);
  }

  @MessagePattern(HardSkillMSG.FIND_ONE)
  findOne(@Payload() id: string) {
    return this.hardSkillsService.findOne(id);
  }

  @MessagePattern(HardSkillMSG.UPDATE)
  update(@Payload() updateHardSkillDto: UpdateHardSkillDto) {
    return this.hardSkillsService.update(updateHardSkillDto.id, updateHardSkillDto);
  }

  @MessagePattern(HardSkillMSG.DELETE)
  remove(@Payload() id: string) {
    return this.hardSkillsService.remove(id);
  }

  @MessagePattern(HardSkillMSG.SEED)
  seed(@Payload() user: any) {
    return this.hardSkillsService.seed(user);
  }
}
