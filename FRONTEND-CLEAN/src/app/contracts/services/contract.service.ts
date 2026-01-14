import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface CreateContractDto {
  artistId: string;
  eventDate: string;
  startTime: string;
  endTime: string;
  city: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContractService {

  private apiUrl = `${environment.apiUrl}/contracts`;

  constructor(private http: HttpClient) {}

  create(dto: CreateContractDto): Observable<any> {
    return this.http.post(this.apiUrl, dto);
  }

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
