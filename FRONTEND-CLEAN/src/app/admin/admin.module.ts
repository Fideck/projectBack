import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { UsersComponent } from './users/users.component';
import { ArtistsComponent } from './artists/artists.component';
import { ContractsComponent } from './contracts/contracts.component';
import { Dashboard } from './dashboard/dashboard.component';


@NgModule({
  declarations: [
    Dashboard,
    ArtistsComponent,
    ContractsComponent,
    UsersComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule
  ]
})
export class AdminModule { }
