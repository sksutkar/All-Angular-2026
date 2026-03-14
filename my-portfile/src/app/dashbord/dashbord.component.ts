import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashbord',
  templateUrl: './dashbord.component.html',
  styleUrls: ['./dashbord.component.scss']
})
export class DashbordComponent {
  scrollToSection(sectionId: string) {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth'
    });
  }
  constructor(private router: Router) { }
  submitForm() {
    alert('Message sent successfully ');
  }
  logout() {
    // optional: clear login data
    localStorage.removeItem('isLoggedIn');
    // redirect to login page
    this.router.navigate(['/']);
  }
}
