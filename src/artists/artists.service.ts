import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Artist } from './entities/artist.entity';
import { CreateArtistDto } from './dto/create-artist.dto';
import { UpdateArtistDto } from './dto/update-artist.dto';
import { isValidUUID } from '../common/utils/uuid.util';

@Injectable()
export class ArtistsService {
  private artists: Map<string, Artist> = new Map();

  findAll(): Artist[] {
    return Array.from(this.artists.values());
  }

  findOne(id: string): Artist {
    if (!isValidUUID(id)) {
      throw new BadRequestException('Invalid artist id');
    }

    const artist = this.artists.get(id);
    if (!artist) {
      throw new NotFoundException('Artist not found');
    }

    return artist;
  }

  create(createArtistDto: CreateArtistDto): Artist {
    if (!createArtistDto.name) {
      throw new BadRequestException('Name is required');
    }

    const id = randomUUID();

    const artist: Artist = {
      id,
      name: createArtistDto.name,
      grammy: createArtistDto.grammy ?? false,
    };

    this.artists.set(id, artist);
    return artist;
  }

  update(id: string, updateArtistDto: UpdateArtistDto): Artist {
    if (!isValidUUID(id)) {
      throw new BadRequestException('Invalid artist id');
    }

    const artist = this.artists.get(id);
    if (!artist) {
      throw new NotFoundException('Artist not found');
    }

    if (updateArtistDto.name !== undefined) {
      artist.name = updateArtistDto.name;
    }

    if (updateArtistDto.grammy !== undefined) {
      artist.grammy = updateArtistDto.grammy;
    }

    this.artists.set(id, artist);
    return artist;
  }

  delete(id: string): void {
    if (!isValidUUID(id)) {
      throw new BadRequestException('Invalid artist id');
    }

    if (!this.artists.has(id)) {
      throw new NotFoundException('Artist not found');
    }

    this.artists.delete(id);
  }
}
