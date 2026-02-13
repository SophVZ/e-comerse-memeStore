import { btnNavegacion } from "./ui.js";

btnNavegacion()

// agregar al carrito
let cart = JSON.parse(localStorage.getItem('shoppingCart')) || {};

const saveCart=()=> {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

export const updateCartCounter=()=> {
    const totalItems=Object.values(cart).reduce((acc,prod)=>acc+prod.quantity,0);
    const counter = document.getElementById('cart-counter');
    if (counter) counter.textContent=totalItems;
}

//agregar carrito
export const agregarCarrito=(productId, productName, productPrice)=>{
    if (cart[productId]) {
        cart[productId].quantity++;
    } else {
        cart[productId] = {
            name: productName,
            price: productPrice,
            quantity: 1
        };
    }
    saveCart();
    updateCartCounter();
}


    //visualizar carrito
const displayCart=()=> {
    const container = document.getElementById('cart-details-container');
    if (!container) return;

    //si esta vacio
    const totalItems=Object.keys(cart).length;
    const summary=document.getElementById('cart-summary')
    
    if (totalItems===0){
        container.html('<p class="alert ">El carrito está vacío</p>');
        if (summary) summary.style.display='none';
    }

    //si hay productos que mostrar
    let totalAmount=0;
    let tableHtml=`
    <table class="table table-striped">
        <thead>
            <tr><th>Item</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th></tr>
        </thead>
        <tbody>`;

    for (let id in cart){
        const p=cart[id];
        const subtotal= p.price+p.quantity;
        totalAmount+=subtotal;
        tableHtml+=`<tr><td>${p.name}</td><td>${p.price}</td><td>${p.quantity}</td><td>${p.subtotal}</td></tr>`;
    }

    tableHtml+='</tbody></table>';
    container.innerHTML=tableHtml;
    if(summary)summary.style.display='block';
    const totalText=document.getElementById('cart-total');
    if (totalText) totalText.textContent=`Total: $${totalAmount}`
}


//vaciar carrito
const vaciarCarrito=()=>{
    localStorage.removeItem('shoppingCart');
    cart={};
    updateCartCounter();
    displayCart();
}

const btnVaciar=document.getElementById('btn-vaciar')
if (btnVaciar){
    btnVaciar.addEventListener('click', (e)=>{
        e.preventDefault()
        if (confirm("¿En verdad quieres vaciar tu carrito?"))
        vaciarCarrito()
    })
}

//Finalizar compra
const btnFinalizar=document.getElementById('btn-finalizar-compra')
if(btnFinalizar){
    btnFinalizar.addEventListener('click',()=>{
        const container=document.getElementById('detalles-carro')
        if (container){
            container.innerHTML=`<div class="alert alert-info" role="alert"><strong>¡Buuu, no funcionó!, es solo una web de practica</strong></div>`
        }
        vaciarCarrito()
        const posicion=container.getBoundingClientRect().top+window.pageYOffset-20
        window.scrollTo({
            top: posicion,
            behavior: 'smooth'
        })
        setTimeout(()=>{
            displayCart();
        },2000)
    })
}
