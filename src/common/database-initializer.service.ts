import { Injectable, Inject } from '@nestjs/common';
import { ArtistsService } from '../artists/artists.service';
import { AlbumsService } from '../albums/albums.service';
import { TracksService } from '../tracks/tracks.service';
import { FavoritesService } from '../favorites/favorites.service';

@Injectable()
export class DatabaseInitializerService {
  constructor(
    @Inject(ArtistsService) private artistsService: ArtistsService,
    @Inject(AlbumsService) private albumsService: AlbumsService,
    @Inject(TracksService) private tracksService: TracksService,
    @Inject(FavoritesService) private favoritesService: FavoritesService,
  ) {
    this.initializeCascadeReferences();
  }

  private initializeCascadeReferences(): void {
    this.artistsService.setTracksService(this.tracksService);
    this.artistsService.setAlbumsService(this.albumsService);
    this.artistsService.setFavoritesService(this.favoritesService);

    this.albumsService.setTracksService(this.tracksService);
    this.albumsService.setFavoritesService(this.favoritesService);

    this.tracksService.setFavoritesService(this.favoritesService);
  }
}
