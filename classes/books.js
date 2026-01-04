class Books{
    constructor(title ,auther){
        this.title = title;
        this.auther = auther;
    }

    info(){
        return(`${this.title } by ${this.auther}`);
        
    }
}
const s = new Books("drama" ,"noshe")
console.log(s);
console.log(s.info());

