import { Component } from '@angular/core';

@Component({
  selector: 'app-directive',
  templateUrl: './directive.component.html',
  styleUrls: ['./directive.component.css']
})
export class DirectiveComponent {

  age: number = 0;


  listOfTech: string[] = ["Angular", "Html", "CSS", "JavaScript", "Bootstrap"];

  Student: string[] = ["swapnil ", 'vishal', 'shankar', 'onkar'];

  todaysDay: string = "Monday";


  listOfTech1: string[] = ["Py", "Java", "Sql", "C,C++", "C#"];


  student: string[] = ["Swapnil", "onkar", "shankar", "d.k"];

  studentData = [
    {
      rollNo: 1,
      name: "swapnil",
      age: 21,
      emailId: "swa@gmail.com"
    },
    {
      rollNo: 2,
      name: "onkar",
      age: 21,
      emailId: "kar@gmail.com"
    },
    {
      rollNo: 3,
      name: "shankar",
      age: 21,
      emailId: "shan@gmail.com"
    },
    {
      rollNo: 4,
      name: "d.k",
      age: 21,
      emailId: "dk@gmail.com"
    },
  ]
  color = "black"

  changeColor(color: string) {
    this.color = color
  }


  carName: string[] = ["tata", "bmw", "kiv", "hyundai", "founter", "rr"];

  sutdentList: string[] = ["swapnil", "onkar", "shankar", "d.k"]


  todayDay1: string = "Monday";


  colar1 = " "
  changeColor1(colar1: string) {
    this.colar1 = colar1
  }




  employeeList: Employee[] = [];
  constructor() {
    this.createEmployeeList();
  }
  createEmployeeList() {
    var empl1 = new Employee("101", "Sam", "Software Developer", 50000, "USA");
    var empl2 = new Employee("102", "Tom", "QA", 65000, "UK");
    var empl3 = new Employee("103", "Mike", "Java Developer", 70000, "USA");
    var empl4 = new Employee("104", "Raj", "Angular Developer", 40000, "India");
    var empl5 = new Employee("105", "David", "Business Analyst", 60000, "UK");
    this.employeeList.push(empl1, empl2, empl3, empl4, empl5);
    console.log(this.employeeList);
  }
}
class Employee {
  empId: string;
  empName: string;
  designation: string;
  salary: number;
  country: string;
  constructor(emp_id: string, emp_name: string, desi: string, salary: number, e_country: string) {
    this.empId = emp_id;
    this.empName = emp_name;
    this.designation = desi;
    this.salary = salary;
    this.country = e_country;
  }
}




