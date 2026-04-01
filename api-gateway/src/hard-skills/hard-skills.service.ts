import { Injectable } from '@nestjs/common';
import { CreateHardSkillDto } from './dto/create-hard-skill.dto';
import { UpdateHardSkillDto } from './dto/update-hard-skill.dto';

@Injectable()
export class HardSkillsService {
  create(createHardSkillDto: CreateHardSkillDto) {
    return 'This action adds a new hardSkill';
  }

  findAll() {
    return `This action returns all hardSkills`;
  }

  findOne(id: number) {
    return `This action returns a #${id} hardSkill`;
  }

  update(id: number, updateHardSkillDto: UpdateHardSkillDto) {
    return `This action updates a #${id} hardSkill`;
  }

  remove(id: number) {
    return `This action removes a #${id} hardSkill`;
  }
}
