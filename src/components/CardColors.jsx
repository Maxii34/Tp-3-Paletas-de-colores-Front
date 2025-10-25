export const CardColors = () => {
  return (
    <>
      <div className="bg-white rounded-lg shadow-xl p-4 w-64 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
        <h3 className="text-gray-600 text-sm mb-3">Nombre color</h3>

        {/* Área de color con gradiente de fondo */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 mb-4">
          <div
            className="w-full h-24 rounded shadow-md"
            //style={{ backgroundColor: colorHex }}
          ></div>
        </div>

        {/* Botón Borrar */}
        <button className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 rounded shadow-md transition-colors">
          Borrar
        </button>
      </div>
    </>
  );
};