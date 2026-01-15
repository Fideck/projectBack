import { Component, OnInit } from '@angular/core';
import { ContractService } from '../../../contracts/services/contract.service';

@Component({
  selector: 'app-artist-contracts',
  templateUrl: './artist-contracts.component.html'
})
export class ArtistContractsComponent implements OnInit {

  contracts: any[] = [];

  constructor(private contractService: ContractService) {}

  ngOnInit(): void {
    this.contractService.getAll().subscribe({
      next: (res: any[]) => this.contracts = res,
      error: err => console.error(err)
    });
  }
}
