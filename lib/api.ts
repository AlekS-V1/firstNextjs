import axios from "axios";

export type Note = {
  id: string;
  title: string;
  content: string;
  categoryId: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
};

export type NoteListResponse = {
  notes: Note[];
  total: number;
};

//axios.defaults.baseURL = "https://next-docs-9f0504b0a741.herokuapp.com/";
// const sui = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;
// const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

axios.defaults.baseURL = "http://localhost:3000/api";

export const getNotes = async (categoryId?: string) => {
  // await delay(2000)
  const res = await axios.get<NoteListResponse>("/notes", {
    params: { categoryId },
  });

  return res.data;
};

export const getSingleNote = async (id: string) => {
  const res = await axios.get<Note>(`/notes/${id}`);
  return res.data;
};

// Решта коду файла

export type Category = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
};

export const getCategories = async () => {
  const res = await axios<Category[]>("/categories");
  return res.data;
};

export interface NewNoteData {
  title: string;
  content: string;
  categoryId: string;
}

export const createNote = async (data: NewNoteData) => {
  const res = await axios.post<Note>("/notes", data);
  console.log(res);
  console.log(res.data);
  return res.data;
};
