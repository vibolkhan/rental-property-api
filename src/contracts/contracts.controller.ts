import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ContractsService } from './contracts.service';
import { CreateContractDto } from './dto/create-contract.dto';
import { UpdateContractDto } from './dto/update-contract.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Contracts')
@Controller()
export class ContractsController {
  constructor(private readonly contractsService: ContractsService) { }

  @Roles(UserRole.OWNER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @Post('rooms/:roomId/contracts')
  @ApiOperation({ summary: 'Create a contract for a room' })
  create(
    @Param('roomId') roomId: string,
    @Body() createContractDto: CreateContractDto,
    @Request() req
  ) {
    return this.contractsService.create(+roomId, createContractDto, req.user);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get('contracts/my')
  @ApiOperation({ summary: 'Get all my contracts' })
  findAllMy(@Request() req) {
    return this.contractsService.findAllMy(req.user);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get('contracts/:id')
  @ApiOperation({ summary: 'Get a contract by ID' })
  findOne(@Param('id') id: string) {
    return this.contractsService.findOne(+id);
  }
}
