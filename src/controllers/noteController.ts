import { Response } from "express";
import Note from "../models/Note";
import { AuthRequest } from "../middleware/authMiddleware";

export const createNote = async (req: AuthRequest, res: Response) => {
  const { title, content } = req.body;

  const note = await Note.create({
    title,
    content,
    user: req.user._id
  });

  res.status(201).json(note);
};

export const getNotes = async (req: AuthRequest, res: Response) => {
  const notes = await Note.find({ user: req.user._id });
  res.json(notes);
};

export const getNoteById = async (req: AuthRequest, res: Response) => {
  const note = await Note.findById(req.params.id);

  if (!note || note.user.toString() !== req.user._id.toString()) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.json(note);
};

export const updateNote = async (req: AuthRequest, res: Response) => {
  const note = await Note.findById(req.params.id);

  if (!note || note.user.toString() !== req.user._id.toString()) {
    return res.status(404).json({ message: "Note not found" });
  }

  note.title = req.body.title || note.title;
  note.content = req.body.content || note.content;

  await note.save();
  res.json(note);
};

export const deleteNote = async (req: AuthRequest, res: Response) => {
  const note = await Note.findById(req.params.id);

  if (!note || note.user.toString() !== req.user._id.toString()) {
    return res.status(404).json({ message: "Note not found" });
  }

  await note.deleteOne();
  res.json({ message: "Note deleted" });
};
