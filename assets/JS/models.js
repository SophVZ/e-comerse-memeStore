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

//Api meme regalo
export const fetchMemeRegalo = async()=>{
    try {
        const response = await fetch('https://meme-api.com/gimme')
        if (!response.ok) throw new Error("Error en la API");
        return await response.json()
    } catch (error){
        console.error("No se pudo cargar el meme: ", error);
        return null
    }
}