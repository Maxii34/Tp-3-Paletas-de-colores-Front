import { Eye, Edit, Trash2 } from "lucide-react";
import { borrarColoresID } from "../helpers/queries";
import Swal from "sweetalert2";

export const CardColors = ({ color, obtenerColores }) => {

  const eliminarColores = () => {
    Swal.fire({
      title: "¿Estás seguro?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const respuesta = await borrarColoresID(color._id);
        if (respuesta.status === 200) {
          await obtenerColores();
          Swal.fire({
            title: "Eliminado!",
            text: "El color ha sido eliminada.",
            icon: "success",
            confirmButtonColor: "#28a745",
          });
        } else {
          Swal.fire({
            title: "Ocurrio un error",
            text: "El color no pudo ser eliminada.",
            icon: "error",
          });
        }
      }
    });
  };
  
  return (
    <>
      <div className="bg-slate-800 rounded-lg shadow-xl p-4 w-64 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 my-2">
        <h3 className="text-slate-300 text-sm mb-3">
          Nombre color: {color.nombreColor}
        </h3>

        {/* Área de color con gradiente de fondo */}
        <div className="bg-slate-700 rounded-lg p-4 mb-4">
          <div
            className="w-full h-24 rounded shadow-md"
            style={{ backgroundColor: color.hexadecimal || color.nombreColor }}
          ></div>
          <h3 className="text-slate-300 text-sm mt-2">
            Hexadecimal: {color.hexadecimal || "No disponible"}
          </h3>
        </div>

        {/* Botones */}
        <div className="flex justify-end gap-1.5">
          <button className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-medium px-3 py-2 rounded shadow-md transition-colors duration-200">
            <Eye className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-1.5 bg-yellow-600 hover:bg-yellow-700 text-white font-medium px-3 py-2 rounded shadow-md transition-colors duration-200">
            <Edit className="w-4 h-4" />
          </button>
          <button onClick={eliminarColores}  className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-medium px-3 py-2 rounded shadow-md transition-colors duration-200">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
};