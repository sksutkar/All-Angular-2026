import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { CollegeService } from '../college.service';
import { Sus2Component } from '../sus2/sus2.component';

@Component({
  selector: 'app-sus',
  templateUrl: './sus.component.html',
  styleUrls: ['./sus.component.css']
})
export class SusComponent {


  displayedColumns: string[] = [
    'id', 'department', 'name', 'mobile', 'email', 'dob', 'gender', 'rollno', 'status'
    , 'action'];

  dataSource = new MatTableDataSource<any>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;


  constructor(private _dialong: MatDialog, private _Sus: CollegeService) {
  }


  ngOnInit(): void {
    this.GetUserlist();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  openuserform() {
    const _dialong = this._dialong.open(Sus2Component);
    _dialong.afterClosed().subscribe(res => {
      if (res) {

        this.GetUserlist();
      }
    });
  }


  GetUserlist() {
    this._Sus.GetUser().subscribe((res: any) => {
      console.log(res);
      this.dataSource.data = res;
    })
  }



  deleteUser(id: number) {
    this._Sus.DeleteUser(id).subscribe(res => {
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
    const _dialongRef = this._dialong.open(Sus2Component, {
      data,
    });

    _dialongRef.afterClosed().subscribe(res => {
      if (res) {

        this.GetUserlist();
      }
    });


  }


}
