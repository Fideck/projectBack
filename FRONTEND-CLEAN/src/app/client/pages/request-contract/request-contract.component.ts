import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ContractService, CreateContractDto } from '../../../contracts/services/contract.service';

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

    const dto: CreateContractDto = {
      artistId: this.artistId,
      eventDate: this.eventDate,
      startTime: this.startTime,
      endTime: this.endTime,
      city: this.city
    };

    this.contractService.create(dto).subscribe({
      next: () => {
        alert('✅ Contrato solicitado correctamente');
        this.router.navigate(['/client/artists']);
      },
error: (err) => {
  console.log('ERROR COMPLETO:', err);
  console.log('ERROR BODY:', err.error);
  alert(JSON.stringify(err.error));
}

    });
  }
}
