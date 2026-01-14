import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ContractService } from '../../../contracts/services/contract.service';

@Component({
  selector: 'app-request-contract',
  templateUrl: './request-contract.component.html'
})
export class RequestContractComponent {

  artistId = '';

  eventDate = '';
  startTime = '';
  endTime = '';
  city = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private contractService: ContractService
  ) {
    this.artistId = this.route.snapshot.paramMap.get('artistId')!;
  }

  request() {
    this.contractService.create({
      artistId: this.artistId,
      eventDate: this.eventDate,
      startTime: this.startTime,
      endTime: this.endTime,
      city: this.city
    }).subscribe({
      next: () => {
        alert('Contrato solicitado correctamente');
        this.router.navigate(['/client']);
      },
      error: err => console.error(err)
    });
  }
}
