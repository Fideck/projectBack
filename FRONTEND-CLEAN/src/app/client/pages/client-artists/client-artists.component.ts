import { Component, OnInit } from '@angular/core';
import { ArtistService, ArtistDto } from '../../../artists/services/artist.service';

@Component({
  selector: 'app-client-artists',
  templateUrl: './client-artists.component.html'
})
export class ClientArtistsComponent implements OnInit {

  artists: ArtistDto[] = [];

  constructor(private artistService: ArtistService) {}

  ngOnInit(): void {
    this.artistService.getAll().subscribe({
      next: (res: ArtistDto[]) => this.artists = res,
      error: err => console.error(err)
    });
  }
}
