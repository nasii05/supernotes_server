import mongoose, { Schema, InferSchemaType } from "mongoose";

const noteSchema = new Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export type NoteDocument = InferSchemaType<typeof noteSchema>;

const Note = mongoose.model("Note", noteSchema);

export default Note;
