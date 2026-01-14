import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ArtistDashboardComponent } from './dashboard/dashboard.component';
import { ArtistEditComponent } from './pages/artist-edit/artist-edit.component';
import { ArtistProfileComponent } from './pages/artist-profile/artist-profile.component';

const routes: Routes = [
  { path: '', component: ArtistDashboardComponent },
  { path: 'profile', component: ArtistProfileComponent },
  { path: 'edit', component: ArtistEditComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ArtistsRoutingModule { }
