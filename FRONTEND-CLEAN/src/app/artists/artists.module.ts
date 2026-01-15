import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ArtistsRoutingModule } from './artists-routing.module';
import { ArtistListComponent } from './pages/artist-list/artist-list.component';
import { ArtistDashboardComponent } from './pages/artist-dashboard/artist-dashboard.component';
import { ArtistProfileComponent } from './pages/artist-profile/artist-profile.component';
import { ArtistEditComponent } from './pages/artist-edit/artist-edit.component';
import { FormsModule } from '@angular/forms';
import { ArtistContractsComponent } from './pages/artist-contracts/artist-contracts.component';


@NgModule({
  declarations: [
    ArtistListComponent,
    ArtistDashboardComponent,
    ArtistProfileComponent,
    ArtistEditComponent,
    ArtistContractsComponent,
  ],
  imports: [
    CommonModule,
    ArtistsRoutingModule,
    FormsModule
  ]
})
export class ArtistsModule { }
