import { actualizarContador,agregarCarrito } from "./carrito.js"
import { solicitarProductos } from "./models.js"
import { btnNavegacion, renderDetalle } from "./ui.js"

actualizarContador()
btnNavegacion()

const idProducto =new URLSearchParams(window.location.search).get('id')

solicitarProductos().then(productos=>{
    const producto=productos.find(p=>p.id===idProducto)
    renderDetalle(producto)
})

const btnCompra= document.getElementById('btn-comprar');
if (btnCompra){
    btnCompra.addEventListener('click', (e)=>{
        e.preventDefault();
        const{productId, productName, productPrice}=btnCompra.dataset;
        agregarCarrito(productId, productName, productPrice);
    })
}