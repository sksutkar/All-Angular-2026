import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  email: string = '';
password: string = '';
errorMessage: string = '';
constructor(private router: Router) { }
onLogin() {
if (this.email === 'swapnil@gmail.com' && this.password === '7123') {
localStorage.setItem('isLoggedIn', 'true');
this.router.navigate(['/dashboard']); // open desktop/dashboard
} else {
this.errorMessage = 'Invalid email or password';
}
}

}
