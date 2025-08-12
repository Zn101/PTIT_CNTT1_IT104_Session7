class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`${this.name}`);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log("Meo meo");
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log("Gau gau");
    }
}
const cat = new Cat("Meo muop");
const dog = new Dog("Cho co");
cat.printName();
cat.makeNoise();
dog.printName();
dog.makeNoise();
export {};
