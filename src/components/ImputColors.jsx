export const ImputColors = () => {
  return (
    <>
      <div className="w-full max-w-2xl mx-auto bg-slate-800 rounded-lg shadow-xl p-6 mt-6">
        <h2 className="text-white text-2xl font-bold mb-4">
          Administrar colores
        </h2>

        <div className="bg-slate-700 rounded-lg p-6 mb-4">
          <div className="flex items-center gap-6">
            {/* Cuadro de color preview */}
            <div className="w-24 h-24 bg-indigo-500 rounded shadow-lg "></div>

            {/* Input de color */}
            <input
              type="text"
              placeholder="Ingrese un color ej Blue"
              className="flex-1 px-4 py-3 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 placeholder-slate-400"
            />
          </div>
        </div>

        {/* Botón Guardar */}
        <div className="flex justify-end">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2 rounded shadow-md transition-colors duration-200">
            Guardar
          </button>
        </div>
      </div>
    </>
  );
};