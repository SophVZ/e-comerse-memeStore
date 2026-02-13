import { btnNavegacion, renderProductos } from "./ui.js";
import { agregarCarrito, updateCartCounter, vaciarCarrito, displayCart } from "./carrito.js";
import { solicitarProductos, ordenAZ, filtroCategoria } from "./models.js";

//Navegación
btnNavegacion();

//Productos 
let productosOriginales=[]

solicitarProductos().then(datos=>{
    productosOriginales=datos

    const iniciales= ordenAZ(productosOriginales, 'todos');
    renderProductos(iniciales, document.getElementById('contenedor-productos'))

    const navBar=document.querySelector('.navbar-nav')
    navBar.addEventListener('click', (e)=>{
        const btnFiltro=e.target.closest('.nav-filtro-btn')
        if (btnFiltro){
            e.preventDefault()
            const categoria=btnFiltro.dataset.filter
            const filtrados=filtroCategoria(productosOriginales, categoria)
            const ordenados =ordenAZ(filtrados, 'todos')
            const contenedor=document.getElementById('contenedor-productos')
            renderProductos(ordenados, contenedor)
        }
    })
    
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




