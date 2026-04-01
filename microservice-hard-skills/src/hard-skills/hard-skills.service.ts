import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { CreateHardSkillDto } from './dto/create-hard-skill.dto';
import { UpdateHardSkillDto } from './dto/update-hard-skill.dto';
import { User } from './entities/user.entity';
import { HardSkill } from './entities/hard-skill.entity';
import { Model } from 'mongoose';
import { PaginationArgs } from 'src/common/dto/args/pagination.args';
import { DataResponse } from 'src/common/types/data-response';
import { loadBackEndSkill, loadDbEnginesSkill, loadFrontEndSkill, loadOtherSkill } from 'src/helpers/load-hard-skills';

@Injectable()
export class HardSkillsService {
  constructor(
    @InjectModel(HardSkill.name)
    private readonly hardSkillsModel: Model<HardSkill>
  ) { }
  async create(createHardSkillDto: CreateHardSkillDto): Promise<HardSkill> {
    return await this.hardSkillsModel.create(createHardSkillDto);
  }

  async findAll(pagination: PaginationArgs): Promise<DataResponse<HardSkill>> {
    const { limit = 10, offset = 0 } = pagination;
    const count: number = await this.hardSkillsModel.countDocuments();
    const experiences = await this.hardSkillsModel.find()
      .populate('lastUpdateBy', '-password')
      .limit(limit)
      .skip(offset);
    return { count, data: experiences }
  }

  async findOne(id: string): Promise<HardSkill> {
    const hardSkill = await this.hardSkillsModel.findById(id)
      .populate('lastUpdateBy', '-password');
    if (!hardSkill) throw new NotFoundException(`${id} not found`);
    return hardSkill;
  }

  async update(id: string, updateHardSkillDto: UpdateHardSkillDto): Promise<HardSkill> {
    const hardSkill = await this.hardSkillsModel.findByIdAndUpdate(id, updateHardSkillDto)
      .populate('lastUpdateBy', '-password');
    if (!hardSkill) throw new NotFoundException(`${id} not found`);
    return hardSkill;
  }

  async remove(id: string): Promise<HardSkill> {
    const hardSkill = await this.hardSkillsModel.findByIdAndDelete(id)
      .populate('lastUpdateBy', '-password');
    if (!hardSkill) throw new NotFoundException(`${id} not found`);
    return hardSkill;
  }

  async seed(user: User) {
    await this.hardSkillsModel.deleteMany({});
    const dataSkills = [];
    dataSkills.push(...loadFrontEndSkill(user));
    dataSkills.push(...loadBackEndSkill(user));
    dataSkills.push(...loadDbEnginesSkill(user));
    dataSkills.push(...loadOtherSkill(user));
    const skills = await this.hardSkillsModel.insertMany(dataSkills)
    return skills[0];
  }
}
