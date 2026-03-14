import { Component,OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { DialogRef } from '@angular/cdk/dialog';
import { EmployeeService } from '../services/employee.service';
import { CoreService } from '../core/core.service';
import { EmpAddEditComponent } from '../emp-add-edit/emp-add-edit.component';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {



displayedColumns: any[] = [
    'id',
    'firstName',
    'lastName',
    'email',
    'dob',
    'gender',
    'eduction',
    'company',
    'experience',
    'package',
    'action',

  ];
  dataSource!: MatTableDataSource<any>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;





  constructor(private dialog: MatDialog, 
    private empService: EmployeeService,
  private coreserv:CoreService
  ) { }



  ngOnInit(): void {
    this.getEmployeeList();
  }

  openAddEditEmpForm() {
    const _dialogRef = this.dialog.open(EmpAddEditComponent);
    _dialogRef.afterClosed().subscribe({
      next: (val) => {
        if (val) {
          this.getEmployeeList();
        }
      },
    })
  }



  getEmployeeList() {
    this.empService.getEmployeeList().subscribe({
      next: (res) => {
        this.dataSource = new MatTableDataSource(res);
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
      },
      error: console.log,
    });
  }


  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }



  deleteEmployess(id: number) {
    this.empService.deleteEmployess(id).subscribe({
      next: (res) => {
        this.coreserv.openSnackBar('Employess Deleted !','done');
        this.getEmployeeList();
      },
      error: console.log,
    })
  }



 openEditForm(data: any) {
  const _dialogRef = this.dialog.open(EmpAddEditComponent, {
    data: data, 
  });

  _dialogRef.afterClosed().subscribe({
    next: (val) => {
      if (val) {
        this.getEmployeeList();
      }
    }
  });
}

}
