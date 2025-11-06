import {mongoose} from "mongoose";
import {modeloCancion} from "./modeloCancion.js"


const modeloPlaylist = mongoose.Schema({
    nombre: {
      type: String,
      required: [true, "El nombre es obligatorio"],
      unique: true
    },
    canciones: [modeloCancion]
  },
  { timestamps: true }
);

const Playlist= mongoose.model("playlist", modeloPlaylist)

export default Playlist;




