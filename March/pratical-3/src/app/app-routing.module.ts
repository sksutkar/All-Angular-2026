import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DbfComponent } from './College/dbf/dbf.component';
import { Dbf2Component } from './College/dbf2/dbf2.component';

const routes: Routes = [
  { path: 'dbf', component: DbfComponent },
  { path: 'dbf/:id', component: DbfComponent },
  { path: 'dbf2', component: Dbf2Component },
  { path: '', redirectTo: '/dbf2', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
