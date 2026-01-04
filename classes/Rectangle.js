function  Rectangle (width ,height){
    this.width = width;
    this.height = height

   

}
Rectangle.prototype.area = function (){
    console.log(this.width *  this.height);
    
}
const rectangle = new Rectangle(4 ,5)
console.log(rectangle.width);
console.log(rectangle.height);
rectangle.area();



function BankAccount(owner ,balance){
    this.owner = owner;
    this.balance = balance;
}

    BankAccount.prototype.deposit = function(amount){
        this.balance += Number(amount)

    }
    BankAccount.prototype.withdrow =function (ampunt){
        if(this.balance >= ampunt){
            this.balance -= ampunt
            return "ok"
        }
        return "you have not enough mony"
    }
    BankAccount.prototype.checkBalaance =  function() {
        console.log(this.balance);
        
    }

const accaount = new BankAccount("moshe" ,1000)
accaount.checkBalaance()




