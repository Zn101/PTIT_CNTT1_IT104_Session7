abstract class Person {
    name: string;
    constructor(name: string) {
        this.name = name;
    }

    displayInfo(): void{

    };
}

class Student extends Person {
    id: string;
    constructor(name: string, id: string) {
        super(name);
        this.id = id;
    }
    displayInfo(): void {
        console.log(`${this.name} - ${this.id}`);
    }
}

class Teacher extends Person {
    subject: string;
    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }
    displayInfo(): void {
        console.log(`${this.name} - ${this.subject}`);
    }
}

const student = new Student("Nguyen A", "123");
const teacher = new Teacher("Nguyen B", "321");

student.displayInfo();
teacher.displayInfo();