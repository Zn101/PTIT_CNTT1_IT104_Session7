class Person {
    constructor(name) {
        this.name = name;
    }
    displayInfo() {
    }
    ;
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`${this.name} - ${this.id}`);
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`${this.name} - ${this.subject}`);
    }
}
const student = new Student("Nguyen A", "123");
const teacher = new Teacher("Nguyen B", "321");
student.displayInfo();
teacher.displayInfo();
export {};
