import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClientDashboardComponent } from './pages/client-dashboard/client-dashboard.component';
import { ClientArtistsComponent } from './pages/client-artists/client-artists.component';
import { RequestContractComponent } from './pages/request-contract/request-contract.component';

const routes: Routes = [
  { path: '', component: ClientDashboardComponent },
  { path: 'artists', component: ClientArtistsComponent },
  { path: 'contract/:artistId', component: RequestContractComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ClientRoutingModule {}
