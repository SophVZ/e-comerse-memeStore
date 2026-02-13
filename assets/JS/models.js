//Productos
export const solicitarProductos= async()=>{
    return fetch('/assets/DATA/productos.json')
        .then(respuesta=>respuesta.json())
        .catch(error=>{
            console.error("Error al cargar ek JSON:", error)
            return[]
        })
}


//Ordenamiento
export const ordenAZ=(lista, filtro)=>{
    //categorias
    let filtrados=(filtro==='todos') ?[...lista] : lista.filter(p=>p.ordenAZ===filtro);
    //ordenar a-z
    return filtrados.sort((a,b)=>a.nombre.localeCompare(b.nombre))
}

//Filtro
export const filtroCategoria=(lista, filtro)=>{
    return (filtro==='todos') ?[...lista] : lista.filter(p=>p.categoria===filtro)
}