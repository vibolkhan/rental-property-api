import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PropertiesService } from './properties.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
// import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'; // Assume standard standard Guard or AuthGuard('jwt')
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Properties')
@Controller('properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) { }

  @Roles(UserRole.OWNER)
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @ApiBearerAuth()
  @Post()
  @ApiOperation({ summary: 'Create a new property' })
  create(@Request() req, @Body() createPropertyDto: CreatePropertyDto) {
    return this.propertiesService.create(createPropertyDto, req.user);
  }

  @Roles(UserRole.OWNER)
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @ApiBearerAuth()
  @Get('my')
  @ApiOperation({ summary: 'Get all my properties' })
  findAllMy(@Request() req) {
    return this.propertiesService.findAllMy(req.user);
  }

  // Public endpoint for viewing a property details
  // Public endpoint for viewing a property details
  @Get(':id')
  @ApiOperation({ summary: 'Get a property by ID' })
  findOne(@Param('id') id: string) {
    return this.propertiesService.findOne(+id);
  }

  @Roles(UserRole.OWNER)
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @ApiBearerAuth()
  @Patch(':id')
  @ApiOperation({ summary: 'Update a property by ID' })
  update(@Request() req, @Param('id') id: string, @Body() updatePropertyDto: UpdatePropertyDto) {
    return this.propertiesService.update(+id, updatePropertyDto, req.user);
  }

  @Roles(UserRole.OWNER)
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @ApiBearerAuth()
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a property by ID' })
  remove(@Request() req, @Param('id') id: string) {
    return this.propertiesService.remove(+id, req.user);
  }
}
