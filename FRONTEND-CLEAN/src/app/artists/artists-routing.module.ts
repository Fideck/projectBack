import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ArtistDashboardComponent } from './pages/artist-dashboard/artist-dashboard.component';
import { ArtistContractsComponent } from './pages/artist-contracts/artist-contracts.component';

const routes: Routes = [
  { path: '', component: ArtistDashboardComponent },
  { path: 'contracts', component: ArtistContractsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ArtistsRoutingModule {}
