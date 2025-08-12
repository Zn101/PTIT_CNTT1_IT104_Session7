class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: string;
    constructor(name: string, speed: number, id: string) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }

    slowDown(speed: number): void {
        this.speed -= speed;
        console.log(`current speed: ${this.speed}`);
    }

    speedUp(speed: number): void {
        this.speed += speed;
        console.log(`current speed: ${this.speed}`);
    }

    showSpeed(): void {
        console.log(`current speed: ${this.speed}`);
    }
}

class Bicycle extends Vehicle {
    private gear: number;
    constructor(speed: number, id: string, gear: number) {
        super("Bicycle", speed, id);
        this.gear = gear;
    }
}

const bicycle = new Bicycle(0, "123", 5);
bicycle.speedUp(50);
bicycle.slowDown(20);
bicycle.showSpeed();