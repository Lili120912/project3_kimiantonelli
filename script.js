let blackbtn = document.querySelector(".theme__button-black")
let lightbtn = document.querySelector(".theme__button-light")
let neonbtn = document.querySelector(".theme__button-neon")

lightbtn.addEventListener("click",function(){
	lightbtn.classList.add("theme__button-active")
	neonbtn.classList.remove("theme__button-active")
	blackbtn.classList.remove("theme__button-active")

})

neonbtn.addEventListener("click",function(){
	lightbtn.classList.remove("theme__button-active")
	neonbtn.classList.add("theme__button-active")
	blackbtn.classList.remove("theme__button-active")
	
})
blackbtn.addEventListener("click",function(){
	lightbtn.classList.remove("theme__button-active")
	neonbtn.classList.remove("theme__button-active")
	blackbtn.classList.add("theme__button-active")
	
})