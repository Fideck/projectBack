import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersComponent } from './users/users.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { CreateUserComponent } from './pages/create-user/create-user.component';
import { CreateArtistComponent } from './pages/create-artist/create-artist.component';

const routes: Routes = [
  { path: '', component: AdminDashboardComponent },
  { path: 'create-user', component: CreateUserComponent },
  { path: 'create-artist', component: CreateArtistComponent },
  { path: 'users', component: UsersComponent }
];



@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
