import { Component } from '@angular/core';

@Component({
  selector: 'app-crud-ex1',
  templateUrl: './crud-ex1.component.html',
  styleUrls: ['./crud-ex1.component.css']
})
export class CrudEx1Component {

  StudentList: Student[] = [];

  constructor() {
    this.createForm();
  }

  createForm() {

    var std1 = new Student(1, "swapnil", 21, "swapnil@gmail.com", "Mcs");
    var std2 = new Student(2, "vishal", 23, "vishal@gmail.com", "Mcs");
    var std3 = new Student(3, "shankar", 22, "shankar@gmail.com", "Mcs");
    var std4 = new Student(4, "sumit", 20, "sumit@gmail.com", "Mca");
    var std5 = new Student(5, "onkar", 21, "onkar@gmail.com", "Mcs");
    var std6 = new Student(6, "sachin", 22, "sachin@gmail.com", "Mca");
    this.StudentList.push(std1, std2, std3, std4, std5, std6);
    console.log(this.StudentList);


  }

}





class Student {

  stdId: number;
  stdName: string;
  stdAge: number;
  stdEmail: string;
  stdDept: string;

  constructor(std_Id: number, std_Name: string, std_Age: number, std_Email: string, std_Dept: string,) {
    this.stdId = std_Id;
    this.stdName = std_Name;
    this.stdAge = std_Age;
    this.stdEmail = std_Email;
    this.stdDept = std_Dept;
  }


}



