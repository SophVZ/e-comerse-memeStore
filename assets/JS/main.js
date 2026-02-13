import { btnNavegacion, renderProductos } from "./ui.js";
import { agregarCarrito, updateCartCounter, vaciarCarrito, displayCart } from "./carrito.js";
import { solicitarProductos, filtroCategoria } from "./models.js";

//Navegación
btnNavegacion();

//Productos 
let productosOriginales=[]

solicitarProductos().then(datos=>{
    productosOriginales=datos

    const iniciales= filtroCategoria(productosOriginales, 'todos');
    renderProductos(iniciales, document.getElementById('contenedor-productos'))
})

//Carrito
updateCartCounter();
const btnCompra= document.getElementById('btn-comprar');
if (btnCompra){
    btnCompra.addEventListener('click', (e)=>{
        e.preventDefault();
        const{productId, productName, productPrice}=btnCompra.dataset;
        agregarCarrito(productId, productName, productPrice);
    })
}

const btnVaciar=document.getElementById('clear-cart-btn');
if (btnVaciar){
    btnVaciar.addEventListener('click', vaciarCarrito)
}

if (document.getElementById('cart-details-container')){
    displayCart()
}




