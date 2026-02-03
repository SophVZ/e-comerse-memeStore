//Productos
let productosOriginales=[];

export const solicitarProductos= async()=>{
    return fetch('assets/DATA/productos.json')
        .then(respuesta=>respuesta.json())
        .catch(error=>{
            console.error("Error al cargar ek JSON:", error)
            return[]
        })
}


//Filtro 
export const filtroCategoria=(lista, filtro)=>{
    //categorias
    let filtrados=(filtro==='todos') ?[...lista] : lista.filter(p=>p.filtroCategoria===filtro);
    //ordenar a-z
    return filtrados.sort((a,b)=a.nombre.localeCompare(b.nombre))
}
