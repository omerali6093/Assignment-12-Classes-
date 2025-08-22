
// 1- Create a simple bank account class with deposit, withdraw, and balance check methods.
// ---------------------------------------------------------------------------------------
class BankAcc {
    constructor(customer, balance = 0) {
        this.customer = customer;
        this.balance = balance
    }

    deposit(amount) {
        if(amount > 0) {
            this.balance += amount;
            console.log(`${this.customer} deposited ${amount}. After deposit balance is: ${this.balance}`);
        } else {
            console.log("Deposit amount must be positve")
        }
    }

    withDraw(amount) {
        if(amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            console.log(`${this.customer} withdraw ${amount} after deposit amount is ${this.balance}`);  
        } else {
            console.log("Invalid amount");
        }
    }

    checkBalance() {
        console.log(`${this.customer} balance: ${this.balance}`);
        return this.balance
    }

}

const customerOner = new BankAcc("Omer", 50000);
customerOner.deposit(2000);
customerOner.withDraw(1000);
customerOner.checkBalance()


console.log("*******************************************************************");
// 2- Create a class for managing a list of tasks (todo list) with add, remove, and list tasks methods.
// --------------------------------------------------------------------------------------


class Todolist {
    constructor(items) {
        
    }
}


// 3- Create a class hierarchy for a school: Person > Student and Teacher.
// --------------------------------------------------------------------------------------

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce () {
        console.log(`Hello my name is ${this.name}, and i'm ${this.age} years olds.`)
    }
}


class Student extends Person {
    constructor(name, age, grade) {
        super(name, age);
        this.grade = grade;
    }

    study() {
        console.log(`${this.name} is studiyng in grade ${this.grade}`);
    }
}


class Teacher extends Person {
    constructor(name, age, subject) {
        super(name, age)
        this.subject = subject
    }

    teach() {
        console.log(`${this.name} is teaching ${this.subject}`);
    }
}

const student1 = new Student("Ali", 17, 11);
student1.introduce()
student1.study()


const teacher = new Teacher("Sir Hammad", 32, "Mathematics");
teacher.introduce()
teacher.teach()
