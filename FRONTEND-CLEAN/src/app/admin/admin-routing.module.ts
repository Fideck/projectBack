import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersComponent } from './users/users.component';
import { ArtistsComponent } from './artists/artists.component';
import { ContractsComponent } from './contracts/contracts.component';
import { DashboardComponent } from '../users/dashboard/dashboard.component';

const routes: Routes = [
  {
    path: '',
    component: DashboardComponent
  },
  {
    path: 'users',
    component: UsersComponent
  },
  {
    path: 'artists',
    component: ArtistsComponent
  },
  {
    path: 'contracts',
    component: ContractsComponent
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
