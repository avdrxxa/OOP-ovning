
/*class Vehicle{
    constructor(seats, doors, maxSpeed){
        console.log(this)
        this.seats= seats
        this.doors= doors
        this.maxSpeed= maxSpeed
    }
    getDiscription(){
        console.log(`This vehicle has ${this.seats} seats.`)
    }
}

class Car extends Vehicle{
    constructor(seats,doors,maxSpeed,isAtomatic,brand ){
        super(seats,doors,maxSpeed,)
        this.isAtomatic=isAtomatic
        this.brand=brand
    }
    getDiscription(){
        console.log(`This vehicle is ${this.isAutomatic ? ' automatic' : ' manual'}. The brand is ${this.brand}`)
        super.getDiscription()
    }
}

let myVehicle= new Vehicle(2,2,230)
let myVolvo= new Car(5,4,220,true,'Volvo')

//console.log(myVolvo)
myVolvo.getDiscription()


let förnamn= document.querySelector('.förnaman')
let efternamn= document.querySelector('.efternaman')
let ålder= document.querySelector('.ålder')
let företag= document.querySelector('.företag')
let isAdmin= document.querySelector('.isAdmin')
let addBtn= document.querySelector('button.add')

class Employee {
    constructor(förnamn,efternamn,ålder,företag,email,isAdmin){
        this.förnamn=förnamn
        this.efternamn=efternamn
        this.ålder=ålder
        this.företag=företag
        this.email=email
        this.email= this.förnamn+'.'+this.efternamn+'@'+this.företag+'.se'
        this.email=this.email.toLowerCase()
        this.isAdmin=isAdmin
    }
}
let employeeList= []

class Factory{
    constructor(){}

    addEmployee(){
        let newEmployee= new Employee(
            förnamn.value,
            efternamn.value,
            ålder.value,
            företag.value,
            null,
            isAdmin.checked
        )
        this.employeeList.push(newEmployee)
        factory.renderList()
    }
    deleteEmployee(){
        this.ul.pop(employee)
    }
    renderList(){
        this.employeeList.array.forEach(emp => {
            let li= document.createElement('li')
            li.innerText=`
            Namn: ${emp.förnamn} ${emp.förnamn} <br> 
            Ålder: ${emp.ålder} <br>
            Företag: ${emp.företag} <br>
            Email: ${emp.email} <br>
            Is admin: ${emp.isAdmin ? 'yes' : 'no'}`
            ul.append(li)
            let btn= document.createElement('button')
            btn.classList.add=('deleteBtn')
            btn.innerText='Delete database'
            ul.append(btn)
            btn.addEventListener('click', factory.deleteEmployee)           
        });
    }
}

let factory = new Factory()


class Admin extends Employee{
    constructor(förnamn,efternamn,ålder,företag,email,isAdmin){
        super(förnamn,efternamn,ålder,företag,email,isAdmin)
        if(this.isAdmin===true){
            if(employee.isAdmin===false){
                this.ul.pop('.deleteBtn')
            }
        }
    }
}

let admin= new Admin()

addBtn.addEventListener('click',() => factory.addEmployee())
*/

let förnamn= document.querySelector('.förnamn')
let efternamn= document.querySelector('.efternamn')
let ålder= document.querySelector('.ålder')
let företag= document.querySelector('.företag')
let isAdmin= document.querySelector('.isAdmin')
let addBtn= document.querySelector('button.add')
let ul = document.querySelector('ul')

class Employee {
    constructor(förnamn,efternamn,ålder,företag,isAdmin){
        this.förnamn=förnamn
        this.efternamn=efternamn
        this.ålder=ålder
        this.företag=företag
        this.email= this.förnamn+'.'+this.efternamn+'@'+this.företag+'.se'
        this.email=this.email.toLowerCase()
        this.isAdmin=isAdmin
    }
    addEmployee(){
            let li= document.createElement('li')
            li.innerText=`
            Namn: ${this.förnamn} ${this.efternamn} 
            Ålder: ${this.ålder} 
            Företag: ${this.företag} 
            Email: ${this.email} 
            Is admin: ${this.isAdmin ? 'yes' : 'no'}`
            if (this.isAdmin === false) {
                const btn = document.createElement('button')
                btn.innerText = 'Delete database'
                btn.addEventListener('click', function () {
                    this.closest('li').remove()
                })
                li.append(btn)
            }
            ul.append(li)
        }}

addBtn.addEventListener('click', () => {
    let employee= new Employee
        (förnamn.value, efternamn.value, ålder.value, företag.value, isAdmin.checked)
        console.log(employee)
        employee.addEmployee()
    })
