import { useEffect, useState } from "react";
import { CardColors } from "../CardColors";
import { ImputColors } from "../ImputColors";
import { listarColores } from "../../helpers/queries";
import { ModalEditar } from "../ModalEditar";

export const Inicio = () => {
  const [colores, setColores] = useState([]);

  const [colorSeleccionado, setColorSeleccionado] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    obtenerColores();
  }, []);

  const obtenerColores = async () => {
    //Solicitar los datos al back, con la funcion de quierie
    const respuesta = await listarColores();
    //Verificar que los datos llegen corresctamente
    if (respuesta.status === 200) {
      const datos = await respuesta.json();
      //Cargar los colores al estate
      setColores(datos);
    }
  };

  const abrirModalEditar = (color) => {
    setColorSeleccionado(color);
    setIsOpen(true);
  };

  const cerrarModalEditar = () => {
    setIsOpen(false);
  };

  return (
    <div className="container mx-auto px-4">
      <ImputColors obtenerColores={obtenerColores} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-5 justify-items-center max-w-5xl mx-auto">
        {colores.map((color) => (
          <CardColors
            key={color._id}
            color={color}
            obtenerColores={obtenerColores}
            abrirModalEditar={abrirModalEditar}
          />
        ))}
      </div>

      <ModalEditar
        isOpen={isOpen}
        cerrarModal={cerrarModalEditar}
        color={colorSeleccionado}
        obtenerColores={obtenerColores}
      />
    </div>
  );
};
