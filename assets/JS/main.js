import { btnNavegacion, renderProductos } from "./ui";
import { agregarCarrito, updateCartCounter, vaciarCarrito, displayCart } from "./carrito";
import { solicitarProductos, filtroCategoria } from "./models";

//Navegación
btnNavegacion();
renderProductos();

//Productos 
let productosOriginales=[]

solicitarProductos().then(datos=>{
    productosOriginales=datos

    const iniciales= filtroCategoria(productosOriginales, 'todos');
    renderProductos(iniciales, document.getElementById('contenedor-productos'))
})

//Carrito
updateCartCounter();
const contenedor= document.getElementById('contenedor-productos');
if (contenedor){
    contenedor.addEventListener('click', (e)=>{
        const btn=e.target.closets('.add-to-cart-btn');
        if (btn){
            e.preventDefault();
            const{productId, productName, productPrice}=btn.dataset;
            agregarCarrito(productId, productName, productPrice);
        }
    })
}

const btnVaciar=document.getElementById('clear-cart-btn');
if (btnVaciar){
    btnVaciar.addEventListener('click', vaciarCarrito)
}

if (document.getElementById('cart-details-container')){
    displayCart()
}




