import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CreateContractDto } from 'src/app/contracts/models/create.contract.dto';
import { Contract } from 'src/app/contracts/models/contract.model';

@Injectable({
  providedIn: 'root'
})
export class ContractService {

  private apiUrl = `${environment.apiUrl}/contracts`;

  constructor(private http: HttpClient) {}

  create(data: CreateContractDto): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  getAll(): Observable<Contract[]> {
    return this.http.get<Contract[]>(this.apiUrl);
  }

  complete(id: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/complete`, {});
  }
}
