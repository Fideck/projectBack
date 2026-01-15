import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { UsersComponent } from './users/users.component';
import { ArtistsComponent } from './artists/artists.component';
import { ContractsComponent } from './contracts/contracts.component';
import { Dashboard } from './dashboard/dashboard.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { CreateUserComponent } from './pages/create-user/create-user.component';
import { CreateArtistComponent } from './pages/create-artist/create-artist.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    Dashboard,
    ArtistsComponent,
    ContractsComponent,
    AdminDashboardComponent,
    CreateUserComponent,
    CreateArtistComponent,
    UsersComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    FormsModule
  ]
})
export class AdminModule { }
