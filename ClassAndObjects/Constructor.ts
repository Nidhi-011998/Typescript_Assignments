
class Student {    //class
    name: string;  //Declaring properties
    age: number;
    course: string;

    constructor(name: string, age: number, course: string) { // Creating a constructor
       //this keyword refers to the current object.
        this.name = name;                                      
        this.age = age;
        this.course = course;
    }

    displayDetails(): void {         //Creating a method
        console.log("Student Name:", this.name);
        console.log("Student Age:", this.age);
        console.log("Student Course:", this.course);
        console.log("--------------------");
    }
}

// Creating two student objects

const student1 = new Student("Rahul", 22, "TypeScript");
const student2 = new Student("Priya", 23, "Playwright");

// Calling the method

student1.displayDetails();
student2.displayDetails();