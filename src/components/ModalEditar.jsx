import { useEffect, useState } from "react";
import { editarColorAPI } from "../helpers/queries";
import Swal from "sweetalert2";

export const ModalEditar = ({ isOpen, cerrarModal, color, obtenerColores }) => {
  const [nombreColor, setNombreColor] = useState("");
  const [hexadecimal, setHexadecimal] = useState("");

  // Cargar los datos del color cuando se abre el modal
  useEffect(() => {
    if (isOpen && color) {
      document.getElementById("my_modal_2").showModal();
      setNombreColor(color.nombreColor || "");
      setHexadecimal(color.hexadecimal || "");
    }
  }, [isOpen, color]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const respuesta = await editarColorAPI(color._id, { 
      nombreColor, 
      hexadecimal 
    });
    
    if (respuesta && respuesta.status === 200) {
      await obtenerColores();
      Swal.fire({
        title: "¡Actualizado!",
        text: "El color ha sido actualizado correctamente.",
        icon: "success",
        confirmButtonColor: "#28a745",
      });
      handleCerrar();
    } else {
      Swal.fire({
        title: "Error",
        text: "No se pudo actualizar el color.",
        icon: "error",
        confirmButtonColor: "#d33",
      });
    }
  };

  const handleCerrar = () => {
    document.getElementById("my_modal_2").close();
    cerrarModal();
  };

  return (
    <dialog id="my_modal_2" className="modal mt-10 ms-10">
      <div className="modal-box bg-slate-800 p-3">
        <h3 className="font-bold text-lg text-slate-200 mb-4">
          Editar Color
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-slate-300 text-sm mb-2 block">
              Nombre del Color
            </label>
            <input
              type="text"
              value={nombreColor}
              onChange={(e) => setNombreColor(e.target.value)}
              className="w-full px-3 py-2 bg-slate-700 text-slate-200 rounded border border-slate-600 focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="text-slate-300 text-sm mb-2 block">
              Hexadecimal
            </label>
            <input
              type="text"
              value={hexadecimal}
              onChange={(e) => setHexadecimal(e.target.value)}
              className="w-full px-3 py-2 bg-slate-700 text-slate-200 rounded border border-slate-600 focus:outline-none focus:border-blue-500"
              placeholder="#000000"
              required
            />
          </div>

          <div className="flex gap-2 justify-center mt-6">
            <button
              onClick={handleCerrar}
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
            >
              Guardar Cambios
            </button>
          </div>
        </form>
      </div>
      
      <form method="dialog" className="modal-backdrop flex justify-center">
        <button onClick={handleCerrar} >close</button>
      </form>
    </dialog>
  );
};