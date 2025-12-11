import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateContractDto } from './dto/create-contract.dto';
import { UpdateContractDto } from './dto/update-contract.dto';
import { Contract } from './entities/contract.entity';
import { RoomsService } from '../rooms/rooms.service';
import { UsersService } from '../users/users.service';
import { User } from '../users/entities/user.entity';

@Injectable()
export class ContractsService {
  constructor(
    @InjectRepository(Contract)
    private contractsRepository: Repository<Contract>,
    private roomsService: RoomsService,
    private usersService: UsersService,
  ) { }

  async create(roomId: number, createContractDto: CreateContractDto, user: User): Promise<Contract> {
    const room = await this.roomsService.findOne(roomId);
    if (room.property.ownerId !== user.userId) {
      throw new ForbiddenException('You can only create contracts for your own rooms');
    }

    const renter = await this.usersService.findOne(createContractDto.renterId);

    const contract = this.contractsRepository.create({
      ...createContractDto,
      room,
      owner: user,
      renter,
      startDate: new Date(createContractDto.startDate),
      endDate: createContractDto.endDate ? new Date(createContractDto.endDate) : undefined,
    });
    return this.contractsRepository.save(contract);
  }

  async findAllMy(user: User): Promise<Contract[]> {
    // If Owner: find where ownerId = user.userId
    // If Renter: find where renterId = user.userId
    // Basic helper:
    if (user.role === 'OWNER') {
      return this.contractsRepository.find({ where: { ownerId: user.userId }, relations: ['room', 'renter'] });
    } else {
      return this.contractsRepository.find({ where: { renterId: user.userId }, relations: ['room', 'owner'] });
    }
  }

  async findOne(id: number): Promise<Contract> {
    const contract = await this.contractsRepository.findOne({
      where: { contractId: id },
      relations: ['room', 'owner', 'renter'],
    });
    if (!contract) throw new NotFoundException(`Contract ${id} not found`);
    return contract;
  }
}
