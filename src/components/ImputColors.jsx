import { useForm } from "react-hook-form";
import { crearColores, listarColores } from "../helpers/queries";
import Swal from "sweetalert2";

export const ImputColors = ({ obtenerColores }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const coloresObjeto = {
    rojo: "#FF0000",
    azul: "#0000FF",
    verde: "#008000",
    amarillo: "#FFFF00",
    naranja: "#FFA500",
    morado: "#800080",
    rosa: "#FFC0CB",
    negro: "#000000",
    blanco: "#FFFFFF",
    gris: "#808080",
    celeste: "#87CEEB",
    turquesa: "#40E0D0",
    violeta: "#EE82EE",
    fucsia: "#FF00FF",
    marron: "#8B4513",
    beige: "#F5F5DC",
    coral: "#FF7F50",
    salmon: "#FA8072",
    dorado: "#FFD700",
    plateado: "#C0C0C0",
  };

  const obtenerCodigo = (nombreColor) => {
    const color = nombreColor.toLowerCase().trim();

    if (coloresObjeto[color]) {
      return coloresObjeto[color];
    }
    return null;
  };

  const onSubmit = async (data) => {
    console.log(data);
    if (!data.nombreColor || !data.nombreColor.trim()) {
      Swal.fire({
        title: "Campos incompletos",
        text: "El nombre del color es requerido.",
        icon: "error",
      });
      return;
    }

    let codigoHex = data.hexadecimal || null;

    if (!codigoHex) {
      codigoHex = obtenerCodigo(data.nombreColor);
      if (!codigoHex) {
        Swal.fire({
          title: "Color no válido",
          text: "Ingresa un color válido en español (ej: rojo, azul) o un código hexadecimal (ej: #FF0000).",
          icon: "error",
        });
        return;
      }
    }

    const colorData = {
      nombreColor: data.nombreColor,
      hexadecimal: codigoHex,
    };

    //crear color
    const respuesta = await crearColores(colorData);
    if (respuesta.status === 200 || respuesta.status === 201) {
      Swal.fire({
        title: `¡Creaste un color!`,
        text: `Has creado un nuevo color ${data.nombreColor} exitosamente.`,
        icon: "success",
      });
      await obtenerColores();
      reset();
    } else {
      Swal.fire({
        title: "Error al crear la tarea",
        text: "Nombre de color o código hexadecimal no válidos.",
        icon: "error",
      });
    }
  };

  return (
    <>
      <div className="w-full max-w-2xl mx-auto bg-slate-800 rounded-lg shadow-xl p-6 mt-4">
        <h2 className="text-white text-2xl font-bold mb-4">
          Administrar colores
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>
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
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 placeholder-slate-400"
                    placeholder="Ingrese un color ej Blue"
                    {...register("nombreColor", {
                      required: "El nombre del color es obligatorio",
                      minLength: {
                        value: 3,
                        message: "Debe tener al menos 3 caracteres",
                      },
                      maxLength: {
                        value: 10,
                        message: "Debe tener como máximo 10 caracteres",
                      },
                    })}
                  />
                  {errors.nombreColor && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.nombreColor.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Código Hexadecimal ( Opcional )
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 placeholder-slate-400"
                    placeholder="Ingrese el código ej #4F46E5"
                    {...register("hexadecimal", {
                      minLength: {
                        value: 7,
                        message: "Debe tener al menos 7 caracteres",
                      },
                      maxLength: {
                        value: 7,
                        message: "Debe tener como máximo 7 caracteres",
                      },
                      pattern: {
                        value: /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/,
                        message: "Formato inválido. Ejemplo: #FF5733",
                      },
                    })}
                  />
                  {errors.hexadecimal && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.hexadecimal.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Botón Guardar */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2 rounded shadow-md transition-colors duration-200"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </>
  );
};
