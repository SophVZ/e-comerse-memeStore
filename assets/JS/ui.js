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

//Tarjeta
export const renderProductos= (productos, contenedor)=>{
    const template = document.getElementById('template-tarjeta').content
    const fragment = document.createDocumentFragment()
    contenedor.innerHTML="";

    productos.forEach(p=>{
        const clonar = template.cloneNode(true);

        clonar.querySelector('.card-title').textContent=p.nombre;
        clonar.querySelector('.card-text').textContent=`$${p.precio} brc.`;
        
        const imagen= clonar.querySelector('.tarjeta__imagen');
        imagen.src=p.imagen;
        imagen.alt=p.nombre;

        cloneElement.querySelector('.producto-item').dataset.categoria=p.categoria;

        const btnCompra=clonar.querySelector('.add-to-cart-btn');
        btnCompra.dataset.productId=p.id;
        btnCompra.dataset.productName=p.nombre;
        btnCompra.dataset.productPrice=p.precio;

        const btnDetalle=clonar.querySelector('.btn-detalle')
        btnDetalle.href=`paginas/detalles.html?id=${p.id}`

        fragment.appendChild(clone);
    })
    contenedor.appendChild(fragment)
}