class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(speed) {
        this.speed -= speed;
        console.log(`current speed: ${this.speed}`);
    }
    speedUp(speed) {
        this.speed += speed;
        console.log(`current speed: ${this.speed}`);
    }
    showSpeed() {
        console.log(`current speed: ${this.speed}`);
    }
}
class Bicycle extends Vehicle {
    constructor(speed, id, gear) {
        super("Bicycle", speed, id);
        this.gear = gear;
    }
}
const bicycle = new Bicycle(0, "123", 5);
bicycle.speedUp(50);
bicycle.slowDown(20);
bicycle.showSpeed();
export {};
