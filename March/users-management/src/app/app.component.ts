import { Component, OnInit, ViewChild, AfterViewInit, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { UserFormComponent } from './components/user-form/user-form.component';
import { UsersService } from './Services/users.service';

import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatSnakBarService } from './Services/mat-snak-bar.service';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, AfterViewInit {
  title = 'users-management';


  displayedColumns: string[] = [
    'id', 'department', 'name', 'mobile', 'email', 'dob', 'gender', 'salary', 'usercode', 'status'
    , 'action'];

  dataSource = new MatTableDataSource<any>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private _dialong: MatDialog, private _sncakBar: MatSnakBarService, private _userServices: UsersService) { }

  ngOnInit(): void {
    this.GetUserList();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  GetUserList() {
    this._userServices.GetUser().subscribe((res: any) => {
      console.log(res);
      this.dataSource.data = res;
    })
  }


  deleteuser(id: number) {
    console.log(id);
    this._userServices.DeleteUser(id).subscribe(res => {
      // alert("UserS Data Deleted Successfully !");
      this._sncakBar.openSnackBar("UserS Data Deleted Successfully !", "Done")
      this.GetUserList();
    })

  }




  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  openuserform() {
    const _dialongRef = this._dialong.open(UserFormComponent);

    _dialongRef.afterClosed().subscribe(res => {
      if (res) {

        this.GetUserList();
      }
    });


  }

  openuserLisform(data: any) {
    const _dialongRef = this._dialong.open(UserFormComponent, {
      data,
    });

    _dialongRef.afterClosed().subscribe(res => {
      if (res) {

        this.GetUserList();
      }
    });


  }

}
