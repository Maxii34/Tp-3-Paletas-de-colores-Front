const colorBackend = import.meta.env.VITE_API_COLOR;

console.log(colorBackend);

//funcion para solicitar los colores creados
export const listarColores = async () => {
  try {
    const respuesta = await fetch(colorBackend);
    console.log(respuesta);
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};
//funcion para crear colores
export const crearColores = async (color) => {
  try {
    const respuesta = await fetch(colorBackend, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(color),
    });
    console.log(respuesta);
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};
//obtener color por id
export const obtenerColoresID = async (id) => {
  try {
    const respuesta = await fetch(`${colorBackend}/${id}`);
    console.log(respuesta);
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};
//funcion para editar color por id
export const editarColorAPI = async (id, color) => {
  try {
    const respuesta = await fetch(`${colorBackend}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(color),
    });
    console.log(respuesta);
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};

//funcion para borrar colores por id
export const borrarColoresID = async (id) => {
  try {
    const respuesta = await fetch(`${colorBackend}/${id}`, {
      method: "DELETE",
    });
    console.log(respuesta);
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};
