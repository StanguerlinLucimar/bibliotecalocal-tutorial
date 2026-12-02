import mongoose from "mongoose";

const Schema = mongoose.Schema;

//criação do documento Genre
const GenreSchema = new Schema({
  name: { type: String, required: true, minLength: 3, maxLength: 100 },
});

// ferramenta para criar um campo virtual que não é persistido no
// banco de dados, mas que pode ser usado como se fosse um campo real
//nesse caso junta o primeiro, segundo nome, formata e retorna como um campo só
GenreSchema.virtual("url").get(function () {
  // We don't use an arrow function as we'll need the this object
  return `/catalog/genre/${this._id}`;
});

// Export model
export default mongoose.model("Genre", GenreSchema);

