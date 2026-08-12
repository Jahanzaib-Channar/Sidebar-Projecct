
let side = document.querySelector(".sidebar")
let close = document.querySelector(".cross")
let open = document.querySelector(".bar")

open.addEventListener("click" , ()=>{
    console.log("working")
    side.classList.add("toggle")
    open.classList.add("visible")
})

close.addEventListener("click" , ()=>{
    console.log("working")
    side.classList.remove("toggle")
    open.classList.remove("visible")

})

