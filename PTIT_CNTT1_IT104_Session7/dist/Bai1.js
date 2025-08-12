class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo() {
        console.log(`${this.name} - ${this.company} - ${this.teamSize}`);
    }
}
const manager = new Manager("Nguyen A", "Company 1", "123456789", 12);
manager.printInfo();
export {};
