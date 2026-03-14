import { Component } from '@angular/core';
import { HttpsService } from '../https.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-sus2',
  templateUrl: './sus2.component.html',
  styleUrls: ['./sus2.component.css']
})
export class Sus2Component {

  userList: any[] = [];

  constructor(private https: HttpsService) {}

  ngOnInit(): void {
    this.GetUser();
  }

  // Get all users
  GetUser() {
    this.https.GetUser().subscribe((res: any) => {
      this.userList = res;
    });
  }

  // Delete user with alert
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

        this.https.DeleteUser(id).subscribe(() => {

          Swal.fire({
            icon: 'success',
            title: 'Deleted!',
            text: 'User deleted successfully.',
            timer: 1500,
            showConfirmButton: false
          });

          this.GetUser(); // refresh list

        });

      }

    });

  }

}