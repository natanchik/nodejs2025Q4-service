import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Track } from './entities/track.entity';
import { CreateTrackDto } from './dto/create-track.dto';
import { UpdateTrackDto } from './dto/update-track.dto';
import { isValidUUID } from '../common/utils/uuid.util';

@Injectable()
export class TracksService {
  private tracks: Map<string, Track> = new Map();

  private favoritesService: any;

  setFavoritesService(favoritesService: any): void {
    this.favoritesService = favoritesService;
  }

  findAll(): Track[] {
    return Array.from(this.tracks.values());
  }

  findOne(id: string): Track {
    if (!isValidUUID(id)) {
      throw new BadRequestException('Invalid track id');
    }

    const track = this.tracks.get(id);
    if (!track) {
      throw new NotFoundException('Track not found');
    }

    return track;
  }

  create(createTrackDto: CreateTrackDto): Track {
    if (!createTrackDto.name || createTrackDto.duration === undefined) {
      throw new BadRequestException('Name and duration are required');
    }

    const id = randomUUID();

    const track: Track = {
      id,
      name: createTrackDto.name,
      artistId: createTrackDto.artistId ?? null,
      albumId: createTrackDto.albumId ?? null,
      duration: createTrackDto.duration,
    };

    this.tracks.set(id, track);
    return track;
  }

  update(id: string, updateTrackDto: UpdateTrackDto): Track {
    if (!isValidUUID(id)) {
      throw new BadRequestException('Invalid track id');
    }

    const track = this.tracks.get(id);
    if (!track) {
      throw new NotFoundException('Track not found');
    }

    if (updateTrackDto.name !== undefined) {
      track.name = updateTrackDto.name;
    }

    if (updateTrackDto.artistId !== undefined) {
      track.artistId = updateTrackDto.artistId;
    }

    if (updateTrackDto.albumId !== undefined) {
      track.albumId = updateTrackDto.albumId;
    }

    if (updateTrackDto.duration !== undefined) {
      track.duration = updateTrackDto.duration;
    }

    this.tracks.set(id, track);
    return track;
  }

  delete(id: string): void {
    if (!isValidUUID(id)) {
      throw new BadRequestException('Invalid track id');
    }

    if (!this.tracks.has(id)) {
      throw new NotFoundException('Track not found');
    }

    if (this.favoritesService) {
      this.favoritesService.removeFromFavorites('track', id);
    }

    this.tracks.delete(id);
  }

  deleteArtistFromTracks(artistId: string): void {
    this.tracks.forEach((track) => {
      if (track.artistId === artistId) {
        track.artistId = null;
      }
    });
  }

  deleteAlbumFromTracks(albumId: string): void {
    this.tracks.forEach((track) => {
      if (track.albumId === albumId) {
        track.albumId = null;
      }
    });
  }

  getTrackIds(): string[] {
    return Array.from(this.tracks.keys());
  }
}
