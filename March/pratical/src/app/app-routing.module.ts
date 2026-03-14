import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DataBindingComponent } from './data-binding/data-binding.component';
import { DirectiveComponent } from './directive/directive.component';
import { CrudEx1Component } from './crud-ex1/crud-ex1.component';
import { ParentComponent } from './parent/parent.component';
import { FormsComponent } from './forms/forms.component';
import { CrudComponent } from './crud/crud.component';
import { CrudlistComponent } from './crudlist/crudlist.component';
import { CrudEx2Component } from './crud-ex2/crud-ex2.component';
import { CrudList1Component } from './crud-list1/crud-list1.component';
import { SuscComponent } from './sus/susc/susc.component';
import { SusListComponent } from './sus/sus-list/sus-list.component';

const routes: Routes = [
  // {path:'data-binding',component:DataBindingComponent},
  // {path:'directive',component:DirectiveComponent},
  // {path:'crud-ex1',component:CrudEx1Component},
  // {path:'parent',component:ParentComponent},
  // {path:'forms',component:FormsComponent},
  // {path:'crud',component:CrudComponent},
  // {path:'crud/:id',component:CrudComponent},
  // {path:'crudlist',component:CrudlistComponent},
  // {path:"crud-ex2",component:CrudEx2Component},
  // {path:'crud-list1/:id"',component:CrudList1Component},
  // {path:'',redirectTo:'data-binding',pathMatch:"full"}


{path:"susc",component:SuscComponent},
  {path:'susc/:id',component:SuscComponent},
  {path:"sus-list",component:SusListComponent},
  {path:'',redirectTo:'susc',pathMatch:"full"}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
