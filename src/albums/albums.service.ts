import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Album } from './entities/album.entity';
import { CreateAlbumDto } from './dto/create-album.dto';
import { UpdateAlbumDto } from './dto/update-album.dto';
import { isValidUUID } from '../common/utils/uuid.util';

@Injectable()
export class AlbumsService {
  private albums: Map<string, Album> = new Map();

  private tracksService: any;
  private favoritesService: any;

  setTracksService(tracksService: any): void {
    this.tracksService = tracksService;
  }

  setFavoritesService(favoritesService: any): void {
    this.favoritesService = favoritesService;
  }

  findAll(): Album[] {
    return Array.from(this.albums.values());
  }

  findOne(id: string): Album {
    if (!isValidUUID(id)) {
      throw new BadRequestException('Invalid album id');
    }

    const album = this.albums.get(id);
    if (!album) {
      throw new NotFoundException('Album not found');
    }

    return album;
  }

  create(createAlbumDto: CreateAlbumDto): Album {
    if (!createAlbumDto.name || createAlbumDto.year === undefined) {
      throw new BadRequestException('Name and year are required');
    }

    const id = randomUUID();

    const album: Album = {
      id,
      name: createAlbumDto.name,
      year: createAlbumDto.year,
      artistId: createAlbumDto.artistId ?? null,
    };

    this.albums.set(id, album);
    return album;
  }

  update(id: string, updateAlbumDto: UpdateAlbumDto): Album {
    if (!isValidUUID(id)) {
      throw new BadRequestException('Invalid album id');
    }

    const album = this.albums.get(id);
    if (!album) {
      throw new NotFoundException('Album not found');
    }

    if (updateAlbumDto.name !== undefined) {
      album.name = updateAlbumDto.name;
    }

    if (updateAlbumDto.year !== undefined) {
      album.year = updateAlbumDto.year;
    }

    if (updateAlbumDto.artistId !== undefined) {
      album.artistId = updateAlbumDto.artistId;
    }

    this.albums.set(id, album);
    return album;
  }

  delete(id: string): void {
    if (!isValidUUID(id)) {
      throw new BadRequestException('Invalid album id');
    }

    if (!this.albums.has(id)) {
      throw new NotFoundException('Album not found');
    }

    if (this.tracksService) {
      this.tracksService.deleteAlbumFromTracks(id);
    }

    if (this.favoritesService) {
      this.favoritesService.removeFromFavorites('album', id);
    }

    this.albums.delete(id);
  }

  deleteArtistFromAlbums(artistId: string): void {
    this.albums.forEach((album) => {
      if (album.artistId === artistId) {
        album.artistId = null;
      }
    });
  }

  getAlbumIds(): string[] {
    return Array.from(this.albums.keys());
  }
}
