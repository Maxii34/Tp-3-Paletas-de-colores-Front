export const CardColors = () => {
  return (
    <>
      <div className="bg-slate-800 rounded-lg shadow-xl p-4 w-64 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
        <h3 className="text-slate-300 text-sm mb-3">Nombre color</h3>

        {/* Área de color con gradiente de fondo */}
        <div className="bg-slate-700 rounded-lg p-4 mb-4">
          <div
            className="w-full h-24 rounded shadow-md"
            //style={{ backgroundColor: colorHex }}
          ></div>
        </div>

        {/* Botón Borrar */}
        <button className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 rounded shadow-md transition-colors duration-200">
          Borrar
        </button>
      </div>
    </>
  );
};