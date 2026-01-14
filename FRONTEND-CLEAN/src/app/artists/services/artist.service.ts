import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Artist } from '../models/artist.model';

@Injectable({
  providedIn: 'root'
})
export class ArtistService {

  private apiUrl = environment.apiUrl + '/artists';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Artist[]>(this.apiUrl);
  }

  getById(id: string) {
    return this.http.get<Artist>(`${this.apiUrl}/${id}`);
  }

  create(artist: Artist) {
    return this.http.post(this.apiUrl, artist);
  }

  update(id: string, artist: Artist) {
    return this.http.put(`${this.apiUrl}/${id}`, artist);
  }
}
