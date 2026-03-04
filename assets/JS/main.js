import { agregarCarrito, actualizarContador } from "./carrito.js";
import { btnNavegacion, renderProductos, renderMemeRegalo } from "./ui.js";
import { solicitarProductos, ordenAZ, filtroCategoria, fetchMemeRegalo } from "./models.js";

actualizarContador();
btnNavegacion();

//Meme regalo
const inicializarRegalo=async()=>{
    if (localStorage.getItem('vistoMeme')) return;
    const data = await fetchMemeRegalo()
    if (data){
        renderMemeRegalo(data);
        const btnRegalo=document.getElementById('btn-regalo');
        btnRegalo.addEventListener('click', ()=>{
            agregarCarrito(data.url,`REGALO: ${data.title}`, 0);
            const memeModal=document.getElementById('meme-modal');
            const modalInstance=bootstrap.Modal.getInstance(memeModal);
            modalInstance.hide();

            localStorage.setItem('vistoMeme', 'true')
        })
    }
}
document.addEventListener("DOMContentLoaded", inicializarRegalo)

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



