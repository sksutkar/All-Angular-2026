import { AfterViewInit, Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { SusComponent } from './sus/sus.component';
import { CollegeService } from './college.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent  implements OnInit, AfterViewInit{
  title = 'pratical-2';
  

  displayedColumns: string[] = [
    'id', 'department', 'name', 'mobile', 'email', 'dob', 'gender', 'rollno', 'status'
    , 'action'];

  dataSource = new MatTableDataSource<any>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;


  constructor(private _dialong: MatDialog,private _Sus:CollegeService) {  
  }


  ngOnInit(): void {
    this.GetUserlist();
  }

 ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

openuserform(){
 const _dialong=this._dialong.open(SusComponent);
  _dialong.afterClosed().subscribe(res => {
      if (res) {

        this.GetUserlist();
      }
    });
}


GetUserlist(){
   this._Sus.GetUser().subscribe((res:any)=>{
    console.log(res);
    this.dataSource.data = res;
   })
}



deleteUser(id:number){
 this._Sus.DeleteUser(id).subscribe(res=>{
  alert("UserS Data Deleted Successfully !");
  this.GetUserlist();
 })
}



  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }




openuserLisform(data: any) {
    const _dialongRef = this._dialong.open(SusComponent, {
      data,
    });

    _dialongRef.afterClosed().subscribe(res => {
      if (res) {

        this.GetUserlist();
      }
    });


  }


}
