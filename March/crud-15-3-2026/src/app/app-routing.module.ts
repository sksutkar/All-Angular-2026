import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './home/login/login.component';
import { SignUpComponent } from './home/sign-up/sign-up.component';
import { SusComponent } from './College/sus/sus.component';


const routes: Routes = [
  {path:'',component:LoginComponent},
  { path: "login", component: LoginComponent },
  { path: "sign-up", component: SignUpComponent },
  { path: "sus", component: SusComponent },//,canActivate: [AuthGuard]
  { path: " ", redirectTo: "login", pathMatch: "full" }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
