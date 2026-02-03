// agregar al carrito
let cart = JSON.parse(localStorage.getItem('shoppingCart')) || {};

export const updateCartCounter=()=> {
    const totalItems=Object.values(cart).reduce((acc,prod)=>acc+prod.quantity,0);
    const counter = document.getElementById('cart-counter');
    if (counter) counter.textContent=totalItems;
}

const saveCart=()=> {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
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

//vaciar carrito
export const vaciarCarrito=()=>{
    localStorage.removeItem('shoppingCart');
    cart = {};
    updateCartCounter();
    if (document.getElementById('cart-details-container')) displayCart();
}

    //visualizar carrito
export const displayCart=()=> {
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




//solo muestra carrito si se esta en pagina carrito
if ($('#cart-details-container').length) {
    displayCart();
}

//finalizar compra
$('#finalize-purchase-btn').on('click', function() {
    $('#cart-details-container').html(
        '<div class="alert alert-info" role="alert">' +
        '<strong>¡Buuu, no funcionó!</strong>' +
        '</div>'
    );
    $('#cart-summary').hide();

    //duracion alert
    localStorage.removeItem('shoppingCart');
    cart = {};
    updateCartCounter();
    setTimeout(function() {
        displayCart();
    }, 2000);

    $('html, body').animate({
        scrollTop: $('#cart-details-container').offset().top - 20
    }, 800)
});