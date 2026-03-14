import { Component } from '@angular/core';

@Component({
  selector: 'app-data-binding',
  templateUrl: './data-binding.component.html',
  styleUrls: ['./data-binding.component.css']
})
export class DataBindingComponent {

  counter: number = 0;

  firstName: string = "swapnil"
  message: string = 'Hello Swapnil'

  changeMessage() {
    this.message = "Welcome Swapnil..."
    this.firstName = 'swapnil sutkar...'
  }


  displayMessage() {
    alert("Welcome Swapnil...");
    console.log("Hello ")
  }
  increment() {
    if (this.counter < 6) {
      ++this.counter;
    }
  }
  decrement() {
    if (this.counter > 0) {
      this.counter--;
    }
  }



}

