import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ContractService } from '../services/contract.service';

@Component({
  selector: 'app-complete-contract',
  template: `
    <h2>Finalizar Contrato</h2>
    <button (click)="complete()">Confirmar</button>
  `
})
export class CompleteContractComponent {

  contractId!: string;

  constructor(
    private route: ActivatedRoute,
    private contractService: ContractService
  ) {
    this.contractId = this.route.snapshot.paramMap.get('id')!;
  }

  complete() {
    this.contractService.complete(this.contractId).subscribe({
      next: () => alert('Contrato finalizado'),
      error: err => console.error(err)
    });
  }
}
