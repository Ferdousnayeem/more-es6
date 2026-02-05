class Dog {
    constructor(name, breed, age){
        this.name = name;
        this.breed = breed;
        this.age = age;
    }

    eat(){
        console.log(`${this.name} is eating`) ;
    }

    bark(){
        console.log(`${this.name} is barking`);
    }
}


class Cat {
    constructor(name, color, age){
        this.name = name;
        this.color = color;
        this.age = age;
    }

    eat(){
        console.log(`${this.name} is eating`) ;
    }

    meow(){
        console.log(`${this.name} is barking`);
    }
}


const dog1 = new Dog('Coffee', 'Deshi')
dog1.eat()

const cat1 = new Cat('SP', 'white', 5)
cat1.eat()

// console.log(dog1);