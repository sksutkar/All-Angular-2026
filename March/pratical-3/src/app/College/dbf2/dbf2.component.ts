import { Component } from '@angular/core';
import { DbfSService } from '../dbf-s.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dbf2',
  templateUrl: './dbf2.component.html',
  styleUrls: ['./dbf2.component.css']
})
export class Dbf2Component {

  userList: any[] = [];

  constructor(private dbfService: DbfSService) {}

  ngOnInit(): void {
    this.GetUser();
  }

  GetUser() {

    this.dbfService.GetUser().subscribe((res: any) => {
      this.userList = res;
    });

  }

  deleteUser(id: number) {

    Swal.fire({
      title: 'Are you sure?',
      text: "You want to delete this user!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, Delete'
    }).then((result) => {

      if (result.isConfirmed) {

        this.dbfService.DeleteUser(id).subscribe(() => {

          Swal.fire({
            icon: 'success',
            title: 'Deleted!',
            text: 'User deleted successfully.',
            timer: 1500,
            showConfirmButton: false
          });

          this.GetUser();

        });

      }

    });

  }

}