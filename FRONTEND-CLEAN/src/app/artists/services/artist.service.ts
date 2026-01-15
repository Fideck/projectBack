import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface ArtistDto {
  id: string;
  stageName: string;
  genre: string;
  city: string;
  biography: string;
}

export interface CreateArtistDto {
  stageName: string;
  genre: string;
  city: string;
  biography: string;
}

@Injectable({ providedIn: 'root' })
export class ArtistService {

  private apiUrl = `${environment.apiUrl}/artists`;

  constructor(private http: HttpClient) {}

 
  getAll(): Observable<ArtistDto[]> {
    return this.http.get<ArtistDto[]>(this.apiUrl);
  }


  createArtist(data: CreateArtistDto): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }


  getById(id: string): Observable<ArtistDto> {
    return this.http.get<ArtistDto>(`${this.apiUrl}/${id}`);
  }


  update(id: string, data: ArtistDto): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }
}
