abstract class Animal {
    name: string;
    constructor(name: string) {
        this.name = name;
    }

    abstract makeNoise():void;
    printName(): void {
        console.log(`${this.name}`);
    }
}

class Cat extends Animal {
    makeNoise(): void {
        console.log("Meo meo");
    }
}

class Dog extends Animal {
    makeNoise(): void {
        console.log("Gau gau");
    }
}

const cat = new Cat("Meo muop");
const dog = new Dog("Cho co");

cat.printName();
cat.makeNoise();

dog.printName();
dog.makeNoise();
