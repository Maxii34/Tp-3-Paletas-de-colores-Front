import { Eye, Edit, Trash2 } from "lucide-react";

export const CardColors = () => {
  return (
    <>
      <div className="bg-slate-800 rounded-lg shadow-xl p-4 w-64 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 my-2">
        <h3 className="text-slate-300 text-sm mb-3">Nombre color: </h3>

        {/* Área de color con gradiente de fondo */}
        <div className="bg-slate-700 rounded-lg p-4 mb-4">
          <div
            className="w-full h-30 rounded shadow-md"
            style={{ backgroundColor: "#4F46E5" }}
          ></div>
          <h3 className="text-slate-300 text-sm mt-2">Hexadecimal: #4F46E5</h3>
        </div>

        {/* Botones */}
        <div className="flex justify-end gap-1.5">
          <button className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-medium px-3 py-2 rounded shadow-md transition-colors duration-200">
            <Eye className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-1.5 bg-yellow-600 hover:bg-yellow-700 text-white font-medium px-3 py-2 rounded shadow-md transition-colors duration-200">
            <Edit className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-medium px-3 py-2 rounded shadow-md transition-colors duration-200">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
};
