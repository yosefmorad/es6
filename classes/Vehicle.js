class Vehicle{
    constructor(type){
        this.type = type
    }


describe(){
    return (`this is a${this.type} type`);
    
}
}


class Car extends Vehicle {
    constructor(type ,brand){
      
        super(type)
          this.brand = brand;
    }

    info(){
        return(`thid is ${this.brand} ,${this.type}` );
        
    }

}
const toyota =new  Car("tyota" ,"colrla")
// console.log(toyota.type);
// console.log (toyota. describe());

// console.log(toyota.brand)
console.log(toyota.info());


