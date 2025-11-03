export const ImputColors = () => {
  return (
    <>
      <div className="w-full max-w-2xl mx-auto bg-slate-800 rounded-lg shadow-xl p-6 mt-4">
        <h2 className="text-white text-2xl font-bold mb-4">
          Administrar colores
        </h2>

        <div className="bg-slate-700 rounded-lg p-6 mb-4">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-40 h-40 bg-indigo-500 rounded shadow-lg"></div>
            <div className="w-full md:flex-1 space-y-4">
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Nombre del Color *
                </label>
                <input
                  type="text"
                  placeholder="Ingrese un color ej Blue"
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 placeholder-slate-400"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Código Hexadecimal ( Opcional )
                </label>
                <input
                  type="text"
                  placeholder="Ingrese el código ej #4F46E5"
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 placeholder-slate-400"
                />
              </div>
            </div>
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
