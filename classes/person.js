class Person{
    constructor(name){
        this.name  =  name
    }
    greed(){
        console.log("hello im " ,this.name);
        
    }
}

class student extends Person{
    constructor(name  ,school){
        super(name)
        this.school = school
    }
    study(){
        console.log(`${this.name} study in ${ this.school}`);
        
    }
}
const nm = new student("yosef" ,"idf")
nm.greed()
nm.study()
console.log(nm.school);
