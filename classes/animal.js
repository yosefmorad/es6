class Animal{
    constructor(name) {
        this.name = name

    }

    sprak(){
        console.log(this.name  ,"make a sound");
        
    }
}


class Dog extends Animal{
    bark(){
        console.log(this.name  ,"brak");
        
    }
    
    }




const dog= new Dog("rexi")
console.log(dog);
dog.sprak()
dog.bark()
