import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PaginationArgs } from 'src/common/dto/args/pagination.args';
import { DataResponse } from 'src/common/types/data-response';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { Experience } from './entities/experience.entity';
import { User } from './entities/user.entity';

@Injectable()
export class ExperiencesService {
  constructor(
    @InjectModel(Experience.name)
    private readonly experiencesModel: Model<Experience>
  ) { }
  async create(createExperienceDto: CreateExperienceDto): Promise<Experience> {
    return await this.experiencesModel.create(createExperienceDto);
  }

  async findAll(pagination: PaginationArgs): Promise<DataResponse<Experience>> {
    const { limit = 10, offset = 0 } = pagination;
    const count: number = await this.experiencesModel.countDocuments();
    const experiences = await this.experiencesModel.find()
      .populate('lastUpdateBy', '-password')
      .limit(limit)
      .skip(offset);
    return { count, data: experiences }
  }

  async findOne(id: string): Promise<Experience> {
    const experience = await this.experiencesModel.findById(id)
      .populate('lastUpdateBy', '-password');
    if (!experience) throw new NotFoundException(`${id} not found`);
    return experience;
  }

  async update(id: string, updateExperienceDto: UpdateExperienceDto): Promise<Experience> {
    const experience = await this.experiencesModel.findByIdAndUpdate(id, updateExperienceDto)
      .populate('lastUpdateBy', '-password');
    if (!experience) throw new NotFoundException(`${id} not found`);
    return experience;
  }

  async remove(id: string) {
    const experience = await this.experiencesModel.findByIdAndDelete(id)
      .populate('lastUpdateBy', '-password');
    if (!experience) throw new NotFoundException(`${id} not found`);
    return experience;
  }

  async seed(user: User) {
    await this.experiencesModel.deleteMany({});
    //TODO: create positions belong to experience and hardskill belongs to positions
    /*const rolePromises = [];
    for (const role of ROLES) {
      const { roleName } = role;
      rolePromises.push(this.create({
        roleName, lastUpdateBy: user
      }));
    }
    const roles = await Promise.all(rolePromises);
    return roles[0];*/
  }
}
