let expenses = JSON.parse(localStorage.getItem("expenses")) || []

let categories={}

expenses.forEach(e=>{

categories[e.category]=(categories[e.category]||0)+Number(e.amount)

})

new Chart(document.getElementById("pie"),{

type:"pie",

data:{
labels:Object.keys(categories),
datasets:[{
data:Object.values(categories)
}]
}

})