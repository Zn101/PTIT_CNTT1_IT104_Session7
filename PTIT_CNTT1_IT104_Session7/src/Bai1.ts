class Employee {
    public name: string;
    protected company: string;
    private phone: string;
    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
}

class Manager extends Employee {
    teamSize: number;
    constructor(name: string, company: string, phone: string, teamSize: number) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo(): void {
        console.log(`${this.name} - ${this.company} - ${this.teamSize}`);
    }
}

const manager = new Manager("Nguyen A", "Company 1", "123456789", 12);
manager.printInfo();
