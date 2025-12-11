import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { Property } from './entities/property.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class PropertiesService {
  constructor(
    @InjectRepository(Property)
    private propertiesRepository: Repository<Property>,
  ) { }

  async create(createPropertyDto: CreatePropertyDto, user: User): Promise<Property> {
    const property = this.propertiesRepository.create({
      ...createPropertyDto,
      owner: user,
    });
    return this.propertiesRepository.save(property);
  }

  async findAllMy(user: User): Promise<Property[]> {
    return this.propertiesRepository.find({
      where: { ownerId: user.userId },
      relations: ['rooms'],
    });
  }

  async findOne(id: number): Promise<Property> {
    const property = await this.propertiesRepository.findOne({
      where: { propertyId: id },
      relations: ['owner', 'rooms'],
    });
    if (!property) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }
    return property;
  }

  async update(id: number, updatePropertyDto: UpdatePropertyDto, user: User): Promise<Property> {
    const property = await this.findOne(id);
    if (property.ownerId !== user.userId) {
      throw new ForbiddenException('You can only update your own properties');
    }
    Object.assign(property, updatePropertyDto);
    return this.propertiesRepository.save(property);
  }

  async remove(id: number, user: User): Promise<void> {
    const property = await this.findOne(id);
    if (property.ownerId !== user.userId) {
      throw new ForbiddenException('You can only delete your own properties');
    }
    await this.propertiesRepository.remove(property);
  }
}
