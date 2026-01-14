import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ContractListComponent } from './pages/contract-list/contract-list.component';
import { CompleteContractComponent } from './pages/complete-contract.component';
import { roleGuard } from '../core/guards/role.guard';

const routes: Routes = [
  {
    path: '',
    component: ContractListComponent,
    canActivate: [roleGuard],
    data: { role: 'ADMIN' }
  },
  {
    path: 'complete/:id',
    component: CompleteContractComponent,
    canActivate: [roleGuard],
    data: { role: 'ADMIN' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ContractsRoutingModule {}
