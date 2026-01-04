let myPar = document.querySelector(".box") // access the div.box of html




for(let i=0; i<36; i++){
    let myDiv = document.createElement("div"); // create a new div elemnt 
    myDiv.classList.add("NEW")  // add a class in myDiv for styling

myPar.appendChild(myDiv)

myDiv.addEventListener("click", function(){
    // alert("kha fs gya yaar , mst gpt krta tha kaam ho jata tha")

    let r = Math.floor(Math.random()*256)
    let g = Math.floor(Math.random()*256)
    let b = Math.floor(Math.random()*256)

// myDiv.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
//  let RGB = 
//  alert(RGB);

if(myDiv.style.backgroundColor){
        myDiv.style.backgroundColor = "";
}else {
    myDiv.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
}

})
}



