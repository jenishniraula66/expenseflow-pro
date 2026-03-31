function exportCSV(){

let expenses = JSON.parse(localStorage.getItem("expenses")) || []

let csv="Name,Amount,Category\n"

expenses.forEach(e=>{

csv+=`${e.name},${e.amount},${e.category}\n`

})

let blob=new Blob([csv])

let a=document.createElement("a")

a.href=URL.createObjectURL(blob)

a.download="report.csv"

a.click()

}

function exportPDF(){

window.print()

}