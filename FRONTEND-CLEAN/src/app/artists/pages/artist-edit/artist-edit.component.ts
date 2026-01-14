import { Component } from '@angular/core';
import { ArtistService } from '../../services/artist.service';
import { Artist } from '../../models/artist.model';

@Component({
  template: `
    <h3>Editar Perfil</h3>

    <input [(ngModel)]="artist.stageName" placeholder="Nombre artístico" />
    <textarea [(ngModel)]="artist.biography"></textarea>
    <input [(ngModel)]="artist.genre" />
    <input [(ngModel)]="artist.city" />

    <button (click)="save()">Guardar</button>
  `
})
export class ArtistEditComponent {

  artist: Artist = {
    id: '',
    stageName: '',
    biography: '',
    genre: '',
    city: ''
  };

  constructor(private artistService: ArtistService) {}

  save() {
    this.artistService.update(this.artist.id, this.artist).subscribe();
  }
}
