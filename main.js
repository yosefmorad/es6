class Animal {
         #name;
    constructor( name ,age ,sound ){
   

        this.#name = name;
        this.age = age;
        this.sound = sound

    }
    getAii(){
        console.log(this.#name  ,this.age ,this.sound);
        
    }
}


const animal = new Animal("cat" ,2 ,"mieo")
// console.log( animal.#name);
animal.getAii()


const obj = new Object
console.log(typeof obj);
