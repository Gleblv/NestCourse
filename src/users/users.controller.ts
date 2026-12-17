import { Body, Controller, Get, Post, UseGuards, UsePipes } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UsersService } from './users.service.js';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { User } from './users.model.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles-auth.decorator.js';
import { AddRoleDto } from './dto/add-role.dto.js';
import { BanUserDto } from './dto/ban-user.dto.js';
import { ValidationPipe } from '../pipes/validation.pipe.js';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private userSerivice: UsersService) {}

  @ApiOperation({
    summary: 'Create user',
  })
  @ApiResponse({
    status: 200,
    type: User,
  })
  @UsePipes(ValidationPipe)
  @Post()
  async create(@Body() userDto: CreateUserDto) {
    return this.userSerivice.createUser(userDto);
  }

  @ApiOperation({
    summary: 'Get all users',
  })
  @ApiResponse({
    status: 200,
    type: [User],
  })
  @UseGuards(JwtAuthGuard)
  @Roles('ADMIN')
  @UseGuards(RolesGuard)
  @Get()
  async getAll() {
    return this.userSerivice.getAllUsers();
  }

  @ApiOperation({
    summary: 'Set role for user',
  })
  @ApiResponse({
    status: 200,
  })
  @UseGuards(JwtAuthGuard)
  @Roles('ADMIN')
  @UseGuards(RolesGuard)
  @UsePipes(ValidationPipe)
  @Post('/role')
  async addRole(@Body() addRoleDto: AddRoleDto) {
    return this.userSerivice.addRole(addRoleDto);
  }

  @ApiOperation({
    summary: 'Ban user',
  })
  @ApiResponse({
    status: 200,
  })
  @UseGuards(JwtAuthGuard)
  @Roles('ADMIN')
  @UseGuards(RolesGuard)
  @Post('/ban')
  async ban(@Body() banUserDto: BanUserDto) {
    return this.userSerivice.ban(banUserDto);
  }
}
