import {
  Injectable,
  BadRequestException,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { Favorites, FavoritesResponse } from './entities/favorites.entity';
import { isValidUUID } from '../common/utils/uuid.util';
import { ArtistsService } from '../artists/artists.service';
import { AlbumsService } from '../albums/albums.service';
import { TracksService } from '../tracks/tracks.service';

@Injectable()
export class FavoritesService {
  private favorites: Favorites = {
    artists: [],
    albums: [],
    tracks: [],
  };

  constructor(
    private readonly artistsService: ArtistsService,
    private readonly albumsService: AlbumsService,
    private readonly tracksService: TracksService,
  ) {}

  getFavorites(): FavoritesResponse {
    const artists = this.favorites.artists
      .map((id) => {
        try {
          return this.artistsService.findOne(id);
        } catch {
          return null;
        }
      })
      .filter((artist) => artist !== null);

    const albums = this.favorites.albums
      .map((id) => {
        try {
          return this.albumsService.findOne(id);
        } catch {
          return null;
        }
      })
      .filter((album) => album !== null);

    const tracks = this.favorites.tracks
      .map((id) => {
        try {
          return this.tracksService.findOne(id);
        } catch {
          return null;
        }
      })
      .filter((track) => track !== null);

    return { artists, albums, tracks };
  }

  addTrackToFavorites(trackId: string): void {
    if (!isValidUUID(trackId)) {
      throw new BadRequestException('Invalid track id');
    }

    try {
      this.tracksService.findOne(trackId);
    } catch {
      throw new UnprocessableEntityException('Track not found');
    }

    if (!this.favorites.tracks.includes(trackId)) {
      this.favorites.tracks.push(trackId);
    }
  }

  removeTrackFromFavorites(trackId: string): void {
    if (!isValidUUID(trackId)) {
      throw new BadRequestException('Invalid track id');
    }

    const index = this.favorites.tracks.indexOf(trackId);
    if (index === -1) {
      throw new NotFoundException('Track not in favorites');
    }

    this.favorites.tracks.splice(index, 1);
  }

  addAlbumToFavorites(albumId: string): void {
    if (!isValidUUID(albumId)) {
      throw new BadRequestException('Invalid album id');
    }

    try {
      this.albumsService.findOne(albumId);
    } catch {
      throw new UnprocessableEntityException('Album not found');
    }

    if (!this.favorites.albums.includes(albumId)) {
      this.favorites.albums.push(albumId);
    }
  }

  removeAlbumFromFavorites(albumId: string): void {
    if (!isValidUUID(albumId)) {
      throw new BadRequestException('Invalid album id');
    }

    const index = this.favorites.albums.indexOf(albumId);
    if (index === -1) {
      throw new NotFoundException('Album not in favorites');
    }

    this.favorites.albums.splice(index, 1);
  }

  addArtistToFavorites(artistId: string): void {
    if (!isValidUUID(artistId)) {
      throw new BadRequestException('Invalid artist id');
    }

    try {
      this.artistsService.findOne(artistId);
    } catch {
      throw new UnprocessableEntityException('Artist not found');
    }

    if (!this.favorites.artists.includes(artistId)) {
      this.favorites.artists.push(artistId);
    }
  }

  removeArtistFromFavorites(artistId: string): void {
    if (!isValidUUID(artistId)) {
      throw new BadRequestException('Invalid artist id');
    }

    const index = this.favorites.artists.indexOf(artistId);
    if (index === -1) {
      throw new NotFoundException('Artist not in favorites');
    }

    this.favorites.artists.splice(index, 1);
  }

  removeFromFavorites(type: 'artist' | 'album' | 'track', id: string): void {
    if (type === 'artist') {
      const index = this.favorites.artists.indexOf(id);
      if (index !== -1) {
        this.favorites.artists.splice(index, 1);
      }
    } else if (type === 'album') {
      const index = this.favorites.albums.indexOf(id);
      if (index !== -1) {
        this.favorites.albums.splice(index, 1);
      }
    } else if (type === 'track') {
      const index = this.favorites.tracks.indexOf(id);
      if (index !== -1) {
        this.favorites.tracks.splice(index, 1);
      }
    }
  }
}
