let cart =
JSON.parse(localStorage.getItem("cart"))
|| [];

let cartItems =
document.getElementById("cartItems");



// EMPTY CART

if(cart.length===0){

cartItems.innerHTML=`

<h1 style="
text-align:center;
width:100%;
">

Cart Is Empty 😢

</h1>

`;

}



cart.forEach((item,index)=>{

cartItems.innerHTML += `

<div class="card">

<img src="${item.image}">

<h2>${item.name}</h2>

<p>₹${item.price}</p>



<button onclick="buyNow()">

Buy Now

</button>



<button onclick="removeItem(${index})">

Remove

</button>

</div>

`;

});



// BUY NOW

function buyNow(){

window.location.href=
"checkout.html";

}



// REMOVE ITEM

function removeItem(index){

cart.splice(index,1);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

location.reload();

}