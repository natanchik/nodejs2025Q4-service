import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { isValidUUID } from '../common/utils/uuid.util';

@Injectable()
export class UsersService {
  private users: Map<string, User> = new Map();

  findAll(): User[] {
    return Array.from(this.users.values()).map((user) =>
      this.excludePassword(user),
    );
  }

  findOne(id: string): User {
    if (!isValidUUID(id)) {
      throw new BadRequestException('Invalid user id');
    }

    const user = this.users.get(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.excludePassword(user);
  }

  create(createUserDto: CreateUserDto): User {
    if (!createUserDto.login || !createUserDto.password) {
      throw new BadRequestException('Login and password are required');
    }

    const id = randomUUID();
    const now = Date.now();

    const user: User = {
      id,
      login: createUserDto.login,
      password: createUserDto.password,
      version: 1,
      createdAt: now,
      updatedAt: now,
    };

    this.users.set(id, user);
    return this.excludePassword(user);
  }

  update(id: string, updatePasswordDto: UpdatePasswordDto): User {
    if (!isValidUUID(id)) {
      throw new BadRequestException('Invalid user id');
    }

    if (!updatePasswordDto.oldPassword || !updatePasswordDto.newPassword) {
      throw new BadRequestException(
        'Old password and new password are required',
      );
    }

    const user = this.users.get(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.password !== updatePasswordDto.oldPassword) {
      throw new ForbiddenException('Old password is incorrect');
    }

    user.password = updatePasswordDto.newPassword;
    user.version += 1;
    user.updatedAt = Date.now();

    this.users.set(id, user);
    return this.excludePassword(user);
  }

  delete(id: string): void {
    if (!isValidUUID(id)) {
      throw new BadRequestException('Invalid user id');
    }

    if (!this.users.has(id)) {
      throw new NotFoundException('User not found');
    }

    this.users.delete(id);
  }

  private excludePassword(user: User): User {
    const { password, ...result } = user;
    return result as User;
  }
}
