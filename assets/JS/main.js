import { agregarCarrito, actualizarContador } from "./carrito.js";
import { btnNavegacion, renderProductos } from "./ui.js";
import { solicitarProductos, ordenAZ, filtroCategoria } from "./models.js";

actualizarContador();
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
const contenedorProductos=document.getElementById('contenedor-productos')
if (contenedorProductos){
    contenedorProductos.addEventListener('click', (e)=>{
        const btn=e.target.closest('.btn-comprar')
        if (btn){
            e.preventDefault()
            const{productId, productName, productPrice}=btn.dataset;
            agregarCarrito(productId, productName, productPrice);
        }
    })
}



