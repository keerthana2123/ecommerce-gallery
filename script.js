function addToCart(name,price,image){

let cart =
JSON.parse(localStorage.getItem("cart"))
|| [];

cart.push({
name:name,
price:price,
image:image
});

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert(name + " Added To Cart ✅");

}



function darkMode(){

document.body.classList.toggle("dark");

}



let searchInput =
document.getElementById("searchInput");

let notFound =
document.getElementById("notFound");

searchInput.addEventListener("keyup",()=>{

let filter =
searchInput.value.toLowerCase();

let cards =
document.querySelectorAll(".card");

let visible=0;

cards.forEach(card=>{

let title =
card.querySelector("h2")
.innerText
.toLowerCase();

if(title.includes(filter)){

card.style.display="block";

visible++;

}

else{

card.style.display="none";

}

});

if(visible===0){

notFound.style.display="block";

}

else{

notFound.style.display="none";

}

});



function filterCategory(category){

let cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

if(category==="all"){

card.style.display="block";

}

else if(
card.dataset.category===category
){

card.style.display="block";

}

else{

card.style.display="none";

}

});

}