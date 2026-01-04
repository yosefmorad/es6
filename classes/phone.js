function Phone(brand ,model){
    this.brand = brand;
    this.model = model;
    this.detals = function(){
        console.log(this.brand ,this.model);
        
    }




}

const myphone = new Phone("galaxi" ,23)
myphone.detals();
