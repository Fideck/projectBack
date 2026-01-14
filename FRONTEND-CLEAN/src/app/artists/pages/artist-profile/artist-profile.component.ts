import { Component, OnInit } from '@angular/core';
import { ArtistService } from '../../services/artist.service';
import { Artist } from '../../models/artist.model';

@Component({
  template: `
    <h3>Mi Perfil</h3>
    <div *ngIf="artist">
      <p><b>Nombre artístico:</b> {{artist.stageName}}</p>
      <p><b>Biografía:</b> {{artist.biography}}</p>
      <p><b>Género:</b> {{artist.genre}}</p>
      <p><b>Ciudad:</b> {{artist.city}}</p>
    </div>
  `
})
export class ArtistProfileComponent implements OnInit {

  artist!: Artist;

  constructor(private artistService: ArtistService) {}

  ngOnInit(): void {
    // En real se obtiene desde token
    this.artistService.getById('MI_ID').subscribe(res => {
      this.artist = res;
    });
  }
}
