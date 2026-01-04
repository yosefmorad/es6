class Shape{

    area(){
        return 0 
    }
}

class Circle extends Shape{

    constructor(raduse){
        super()
        this.r = raduse
    }

    area(){
        return Math.PI * this.r ** 2
    }
}

class Side extends Shape {
    constructor(side){
        super()
        this.side = side
    }

    area(){
        console.log(this.side ** 2 );
        
    }
}

const shap =new  Circle(3)
console.log(shap.area());

const side = new Side(4)
side.area()