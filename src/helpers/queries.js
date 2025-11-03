const colorBackend = import.meta.env.VITE_API_COLOR;

console.log(colorBackend);


//funcion para solicitar los colores
export const listarColores = async ()=>{
    try {
        const respuesta = await fetch(colorBackend)
        console.log(respuesta)
        return respuesta
    } catch (error) {
        console.error(error)
        return null
    }
}

export const obtenerColoresID = async (id)=>{
    try {
        const respuesta = await fetch(`${colorBackend}/${id}`)
        console.log(respuesta)
        return respuesta
    } catch (error) {
        console.error(error)
        return null
    }
}

