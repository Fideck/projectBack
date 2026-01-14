import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientRoutingModule } from './client-routing.module';
import { FormsModule } from '@angular/forms';

import { ClientDashboardComponent } from './pages/client-dashboard/client-dashboard.component';
import { ClientArtistsComponent } from './pages/client-artists/client-artists.component';
import { RequestContractComponent } from './pages/request-contract/request-contract.component';

@NgModule({
  declarations: [
    ClientDashboardComponent,
    ClientArtistsComponent,
    RequestContractComponent
  ],
  imports: [
    CommonModule,
    ClientRoutingModule,   
    FormsModule
  ]
})
export class ClientModule {}
