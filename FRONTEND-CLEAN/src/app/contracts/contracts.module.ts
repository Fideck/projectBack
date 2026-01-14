import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContractsRoutingModule } from './contracts-routing.module';
import { CompleteContractComponent } from './pages/complete-contract.component';
import { ContractListComponent } from './pages/contract-list/contract-list.component';
@NgModule({
  declarations: [
    ContractListComponent,
    CompleteContractComponent
  ],
  imports: [
    CommonModule,
    ContractsRoutingModule
  ]
})
export class ContractsModule {}
