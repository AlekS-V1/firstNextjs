import axios from "axios";

export type Note = {
    id: string;
    title: string;
    content: string;
    categoryId: string;
    userId: string;
    createdAt: string;
    updatedAt: string;
}

export type NoteListResponse = {
    notes: Note[];
    total: number;
}

axios.defaults.baseURL = "https://notehub-public.goit.study/api";
const sui = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;
// const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getNotes = async () => {
    // await delay(2000)
    const res = await axios.get<NoteListResponse>('/notes', {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${sui}`,
    },
    });
    return res.data;
};

export const getSingleNote = async (id: string) => {
    const res = await axios.get<Note>(`/notes/${id}`, {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${sui}`,
    },
    });
    return res.data;
};
