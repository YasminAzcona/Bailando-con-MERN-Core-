import {mongoose} from "mongoose";


const modeloCancion = mongoose.Schema({
    titulo: {
      type: String,
      required: [true, "El título es obligatorio"],
      minlength: [6, "El título debe tener al menos 6 caracteres"],
      maxlength: [255, "El título no puede superar los 255 caracteres"],
    },
    artista: {
      type: String,
      required: [true, "El artista es obligatorio"],
      minlength: [10, "El artista debe tener al menos 10 caracteres"],
      maxlength: [255, "El artista no puede superar los 255 caracteres"],
    },
    anioLanzamiento: {
      type: Number,
      required : [true, "Elnaño debe ser entre 1900 y 2025"],
      minlength : [1900, "No es posible"],
      maxlength : [2025, "No es posible"]
    },
    genero: {
      type: String,
      required: [true, "El género es obligatorio"],
    },
  },
  { timestamps: true }
);

const cancion= mongoose.model("cancion", modeloCancion)

export default cancion;




