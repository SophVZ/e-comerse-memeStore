import { btnNavegacion } from "./ui.js";

btnNavegacion()

// agregar al carrito
let carro = JSON.parse(localStorage.getItem('carrito')) || {};

const guardarCarro=()=> {
    localStorage.setItem('carrito', JSON.stringify(carro));
}

export const actualizarContador=()=> {
    const totalItems=Object.values(carro).reduce((acc,prod)=>acc+prod.quantity,0);
    const contador = document.getElementById('contador-carrito');
    if (contador) contador.textContent=totalItems>0?totalItems:'0';
}

//agregar carrito
export const agregarCarrito=(productId, productName, productPrice)=>{
    if (carro[productId]) {
        carro[productId].quantity++;
    } else {
        carro[productId] = {
            name: productName,
            price: parseFloat(productPrice),
            quantity: 1
        };
    }
    guardarCarro();
    actualizarContador();
}


    //visualizar carrito
const mostrarCarro=()=> {
    const container = document.getElementById('detalles-carro');
    if (!container) return;
    const resumen=document.getElementById('resumen-carrito')

    //si esta vacio
    const ids=Object.keys(carro);

    if (ids.length===0){
        container.innerHTML=`<p class="alert alert-info text-center">El carrito está vacío.</p>`
        if (resumen) resumen.style.display='none';
        actualizarContador();
        return
    }

    //si hay productos que mostrar
    let totalCarrito=0;
    let cantidadCarrito=0;
    let tableHtml=`
<table class="table table-striped align-middle">
    <thead>
        <tr>
            <th>Item</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Subtotal</th>
            <th></th>
        </tr>
    </thead>
    <tbody>`;

    for (let id in carro){
        const p=carro[id];
        const subtotal= p.price*p.quantity;
        totalCarrito+=subtotal;
        cantidadCarrito+=p.quantity;
        tableHtml+=`
        
<tr>
    <td>${p.name}</td>
    <td>${p.price}</td>
    <td>
        <div class="btn-group btn-group-sm">
            <button class="btn btn-outline-dark btn-restar btn-cantidad" data-id="${id}">-</button>
            <p class="mx-3 my-auto">${p.quantity}</p>
            <button class="btn btn-outline-dark btn-sumar btn-cantidad" data-id="${id}">+</button>
        </div> 
    </td>
    <td>${subtotal}</td>
    <td>
        <button class="btn btn-danger btn-sm btn-eliminar" data-id=${id}>
            <i class="bi bi-trash">Eliminar</i>
        </button>
    </td>
</tr>`;
    }

    tableHtml+='</tbody></table>';
    container.innerHTML=tableHtml;
    if(resumen)resumen.style.display='block';
    const totalTexto=document.getElementById('cart-total');
    if (totalTexto) totalTexto.textContent=`Total: $${totalCarrito.toFixed(2)}`
    const totalCAntidad=document.getElementById('cart-cantidad')
    if (totalCAntidad)totalCAntidad.textContent=`Cantidad: $${cantidadCarrito} items`

    eBtnTabla()
}

//botones tabla
const eBtnTabla=()=>{
    //Btn sumar
    const btnSumar=document.querySelectorAll('.btn-sumar')
    btnSumar.forEach(btn=>{
        btn.addEventListener('click', (e)=>{
            const id =e.target.dataset.id;
            carro[id].quantity++;
            guardarCarro();
            actualizarContador();
            mostrarCarro();
        })
    })
    //Btn restar
    const btnRestar=document.querySelectorAll('.btn-restar');
    btnRestar.forEach(btn=>{
        btn.addEventListener('click', (e)=>{
            const id =e.target.dataset.id;
            if(carro[id].quantity>1){
                carro[id].quantity--
            }else{
                delete carro[id]
            }
            guardarCarro();
            actualizarContador();
            mostrarCarro();
        })
    })
    //Btn eliminar
    const btnEliminar=document.querySelectorAll('btn-eliminar');
    btnEliminar.forEach(btn=>{
        btn.addEventListener('click', (e)=>{
            const id=e.currentTarget.dataset.id
            delete carro[id]
            guardarCarro();
            actualizarContador();
            mostrarCarro();
        })
    })
}

//vaciar carrito
const vaciarCarrito=()=>{
    localStorage.removeItem('carrito');
    carro={};
    actualizarContador();
    mostrarCarro();
}

const btnVaciar=document.getElementById('btn-vaciar')
if (btnVaciar){
    btnVaciar.addEventListener('click', (e)=>{
        e.preventDefault()
        const nProductos=Object.keys(carro).length>0
        if (nProductos){
            if (confirm("¿En verdad quieres vaciar tu carrito?"))
            vaciarCarrito()
        } else {
            window.alert('El carrito ya esta vacío.')
        }
    })
}

//Finalizar compra
const btnFinalizar=document.getElementById('btn-finalizar-compra')
if(btnFinalizar){
    btnFinalizar.addEventListener('click',()=>{
        const container=document.getElementById('detalles-carro')
        const resumen=document.getElementById('resumen-carrito')
        if (container){
            container.innerHTML=`<div class="alert alert-info" role="alert"><strong>¡Buuu, no funcionó!, es solo una web de practica.</strong></div>`
        }
        if (resumen) resumen.style.display='none'
        const posicion=container.getBoundingClientRect().top+window.pageYOffset-20
        window.scrollTo({
            top: posicion,
            behavior: 'smooth'
        })
        localStorage.removeItem('carrito')
        carro={}
        actualizarContador()
        setTimeout(()=>{
            mostrarCarro();
        },2500)
    })
}

const inicializarCarrito=()=>{
    actualizarContador()
    if (document.getElementById('detalles-carro')){
        mostrarCarro()
    }
}

inicializarCarrito()
