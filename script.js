let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")
let count = 0

function increment(){
    count += 1
    countEl.textContent = count
}

// let saveEl= document.getElementById("save-btn")

function save(){
    let countStr = count + " - " 
    console.log(count)
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}
