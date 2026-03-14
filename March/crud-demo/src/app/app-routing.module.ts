import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Sus2Component } from './sus2/sus2.component';
import { Sus1Component } from './sus1/sus1.component';

const routes: Routes = [
  { path: 'sus1', component: Sus1Component },
  { path: 'sus1/:id', component: Sus1Component },
  { path: 'sus2', component: Sus2Component },
  { path: '', redirectTo: '/sus2', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
