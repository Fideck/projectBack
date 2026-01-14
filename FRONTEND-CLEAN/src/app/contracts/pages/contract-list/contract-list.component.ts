import { Component, OnInit } from '@angular/core';
import { ContractService } from '../../services/contract.service';
import { Contract } from '../../models/contract.model';

@Component({
  selector: 'app-contract-list',
  template: `
    <h2>Contratos</h2>

    <table>
      <tr>
        <th>Artista</th>
        <th>Usuario</th>
        <th>Estado</th>
        <th>Acciones</th>
      </tr>

      <tr *ngFor="let contract of contracts">
        <td>{{ contract.artistName }}</td>
        <td>{{ contract.userName }}</td>
        <td>{{ contract.status }}</td>
        <td>
          <button
            *ngIf="contract.status !== 'COMPLETED'"
            (click)="complete(contract.id)">
            Finalizar
          </button>
        </td>
      </tr>
    </table>
  `
})
export class ContractListComponent implements OnInit {

  contracts: Contract[] = [];

  constructor(private contractService: ContractService) {}

  ngOnInit(): void {
    this.loadContracts();
  }

  loadContracts() {
    this.contractService.getAll().subscribe({
      next: data => this.contracts = data,
      error: err => console.error(err)
    });
  }

  complete(id: string) {
    this.contractService.complete(id).subscribe({
      next: () => this.loadContracts(),
      error: err => console.error(err)
    });
  }
}
