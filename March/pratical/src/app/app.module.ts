import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CrudEx1Component } from './crud-ex1/crud-ex1.component';
import { DataBindingComponent } from './data-binding/data-binding.component';
import { DirectiveComponent } from './directive/directive.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ParentComponent } from './parent/parent.component';
import { ChildComponent } from './child/child.component';
import { FormsComponent } from './forms/forms.component';
import { CrudComponent } from './crud/crud.component';
import{HttpClientModule}from '@angular/common/http';
import { CrudlistComponent } from './crudlist/crudlist.component';
import { CrudEx2Component } from './crud-ex2/crud-ex2.component';
import { CrudList1Component } from './crud-list1/crud-list1.component';
import { SuscComponent } from './sus/susc/susc.component';
import { SusListComponent } from './sus/sus-list/sus-list.component'

@NgModule({
  declarations: [
    AppComponent,
    CrudEx1Component,
    DataBindingComponent,
    DirectiveComponent,
    ParentComponent,
    ChildComponent,
    FormsComponent,
    CrudComponent,
    CrudlistComponent,
    CrudEx2Component,
    CrudList1Component,
    SuscComponent,
    SusListComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    
   
    
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
