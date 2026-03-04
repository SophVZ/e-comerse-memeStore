import { agregarCarrito } from "./carrito.js";

//Botones
export const btnNavegacion=()=>{
    const btnSubir=document.getElementById('scrollToTop')
    if (btnSubir) {
        btnSubir.addEventListener('click', (e)=>{
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            })
        })
    }
    const btnVolver=document.getElementById('backButton')
    if (btnVolver){
        btnVolver.addEventListener('click', (e)=>{
            e.preventDefault();
            window.history.back();
        })
    }
}

//Tarjeta productos
export const renderProductos= (productos, contenedor)=>{
    const template = document.getElementById('template-tarjeta').content
    const fragment = document.createDocumentFragment()
    contenedor.innerHTML="";

    productos.forEach(p=>{
        const clonar = template.cloneNode(true);

        clonar.querySelector('.card-title').textContent=p.nombre;
        clonar.querySelector('.card-text').textContent=`$ ${p.precio} brc.`;
        
        const imagen= clonar.querySelector('.tarjeta__imagen');
        imagen.src=p.imagen;
        imagen.alt=p.nombre;

        clonar.querySelector('.producto-item').dataset.categoria=p.categoria;

        const btnCompra=clonar.querySelector('.btn-comprar');
        if (btnCompra){
            btnCompra.dataset.productId=p.id;
            btnCompra.dataset.productName=p.nombre;
            btnCompra.dataset.productPrice=p.precio;
        }

        const btnDetalle=clonar.querySelector('.btn-detalle')
        btnDetalle.href=`paginas/detalles.html?id=${p.id}`

        fragment.appendChild(clonar);
    })
    contenedor.appendChild(fragment)
}

//tarjeta detalles
export const renderDetalle=(p)=>{
    if(!p) return console.log('Producto no encontrado');

    const navNombre=document.querySelectorAll('.nombre-producto')
    if (navNombre) {
        navNombre.forEach(el=>{
            el.textContent=p.nombre;
        })
    }

    const img= document.getElementById('detalle-imagen')
    if (img){
        img.src=`/${p.imagen}`
        img.alt=p.nombre
    }

    const descripcion=document.getElementById('detalle-descripcion')
    if (descripcion) descripcion.innerHTML=`${p.detalles}`;

    const precio=document.getElementById('precio')
    if (precio) precio.textContent=`$ ${p.precio} brc.`;

    const btnCompra=document.getElementById('btn-comprar')
    if (btnCompra) {
        btnCompra.dataset.productId=p.id
        btnCompra.dataset.productName=p.nombre
        btnCompra.dataset.productPrice=p.precio
    }
}

//Mostrar meme regalo
export const renderMemeRegalo = (data)=>{
    const memeImg=document.getElementById('meme-img');
    const memeTitulo=document.getElementById('meme-titulo');

    if (memeImg){
        memeImg.src=data.url;
        memeTitulo.innerText=data.title;

        const memeModal=document.getElementById('meme-modal');
        const bootstrapModal= new bootstrap.Modal(memeModal);
        bootstrapModal.show();
    }
};