export const ImputColors = () => {
  return (
    <>
      <div className="w-full max-w-2xl mx-auto bg-gray-600 rounded-lg drop-shadow-lg p-6 mt-6">
        <h2 className="text-white text-2xl font-boldlg mb-4">
          Administrar colores
        </h2>

        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6 mb-4">
          <div className="flex items-center gap-6">
            {/* Cuadro de color preview */}
            <div className="w-24 h-24 bg-indigo-700 rounded shadow-md flex-shrink-0"></div>

            {/* Input de color */}
            <input
              type="text"
              placeholder="Ingrese un color ej Blue"
              className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-600"
            />
          </div>
        </div>

        {/* Botón Guardar */}
        <div className="flex justify-end">
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-2 rounded shadow-md transition-colors">
            Guardar
          </button>
        </div>
      </div>
    </>
  );
};
