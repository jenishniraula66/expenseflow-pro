let expenses = JSON.parse(localStorage.getItem("expenses")) || []

function addExpense(){

let name=document.getElementById("name").value
let amount=document.getElementById("amount").value
let category=document.getElementById("category").value

expenses.push({name,amount,category,date:new Date()})

localStorage.setItem("expenses",JSON.stringify(expenses))

render()

}

function render(){

let list=document.getElementById("list")

if(!list) return

list.innerHTML=""

let balance=0

expenses.forEach((e,i)=>{

balance+=Number(e.amount)

let div=document.createElement("div")

div.className="card"

div.innerHTML=`

${e.name} - ₹${e.amount} (${e.category})

<button onclick="deleteExpense(${i})">Delete</button>

`

list.appendChild(div)

})

document.getElementById("balance").innerText=balance

}

function deleteExpense(i){

expenses.splice(i,1)

localStorage.setItem("expenses",JSON.stringify(expenses))

render()

}

render()