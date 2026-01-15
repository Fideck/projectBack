import { Component } from '@angular/core';
import { ArtistService, CreateArtistDto } from '../../../artists/services/artist.service';

@Component({
  selector: 'app-create-artist',
  templateUrl: './create-artist.component.html'
})
export class CreateArtistComponent {

  stageName = '';
  genre = '';
  city = '';
  biography = '';

  constructor(private artistService: ArtistService) {}

  save() {

    const dto: CreateArtistDto = {
      stageName: this.stageName,
      genre: this.genre,
      city: this.city,
      biography: this.biography
    };

    this.artistService.createArtist(dto).subscribe({
      next: () => {
        alert('Artista creado correctamente');
        this.stageName = '';
        this.genre = '';
        this.city = '';
        this.biography = '';
      },
      error: (err) => {
        console.error(err);
        alert('❌ Error al crear artista');
      }
    });
  }
}
