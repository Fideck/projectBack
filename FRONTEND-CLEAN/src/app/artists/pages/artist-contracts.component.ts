import { Component, OnInit } from '@angular/core';
import { ContractService } from '../../contracts/services/contract.service';
import { Contract } from '../../contracts/models/contract.model';

@Component({
  template: `
    <h3>Contratos Recibidos</h3>

    <div *ngFor="let c of contracts">
      <p>{{c.eventDate}} - {{c.city}} - {{c.status}}</p>
      <button (click)="accept(c.id)">Aceptar</button>
      <button (click)="reject(c.id)">Rechazar</button>
    </div>
  `
})
export class ArtistContractsComponent implements OnInit {

  contracts: Contract[] = [];

  constructor(private contractService: ContractService) {}

  ngOnInit() {
    this.contractService.getByArtist().subscribe(res => {
      this.contracts = res;
    });
  }

  accept(id: string) {
    this.contractService.accept(id).subscribe();
  }

  reject(id: string) {
    this.contractService.reject(id).subscribe();
  }
}
