import axios from "axios";

// export type Note = {
//   id: string;
//   title: string;
//   content: string;
//   categoryId: string;
//   userId: string;
//   createdAt: string;
//   updatedAt: string;
// };

// export type NoteListResponse = {
//   notes: Note[];
//   total: number;
// };

//axios.defaults.baseURL = "https://next-docs-9f0504b0a741.herokuapp.com/";
// const sui = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;
// const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// axios.defaults.baseURL = "http://localhost:3000/api";

// Створюємо інстанс axios замість defaults, щоб не дублювати налаштування для кожного запиту
export const nextServer = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true, // дозволяє axios працювати з cookie
});

// export const getNotes = async (categoryId?: string) => {
//   // await delay(2000)
//   const res = await nextServer.get<NoteListResponse>("/notes", {
//     params: { categoryId },
//   });

//   return res.data;
// };

// export const getSingleNote = async (id: string) => {
//   const res = await nextServer.get<Note>(`/notes/${id}`);
//   return res.data;
// };

// // Решта коду файла

// export type Category = {
//   id: string;
//   name: string;
//   description: string;
//   createdAt: string;
//   updatedAt: string;
// };

// export const getCategories = async () => {
//   const res = await nextServer<Category[]>("/categories");
//   return res.data;
// };

// export interface NewNoteData {
//   title: string;
//   content: string;
//   categoryId: string;
// }

// export const createNote = async (data: NewNoteData) => {
//   const res = await nextServer.post<Note>("/notes", data);
//   console.log(res);
//   console.log(res.data);
//   return res.data;
// };

// //  створює новий обліковий запис і повертає нам об’єкт користувача

// export type RegisterRequest = {
//   email: string;
//   password: string;
//   userName: string;
// };

// export type User = {
//   id: string;
//   email: string;
//   userName?: string;
//   photoUrl?: string;
//   createdAt: Date;
//   updatedAt: Date;
// };

// export const register = async (data: RegisterRequest) => {
//   const res = await nextServer.post<User>("/auth/register", data);
//   return res.data;
// };

// //  POST-запит на сервер – надсилає email і пароль, щоб перевірити, чи є такий акаунт та створює сесію або токен і повертає його нам

// export type LoginRequest = {
//   email: string;
//   password: string;
// };

// export const login = async (data: LoginRequest) => {
//   const res = await nextServer.post<User>("/auth/login", data);
//   return res.data;
// };

// // щоб дізнатися, чи дійсні поточні токени в браузері, нам потрібно зробити GET-запит до /auth/session

// type CheckSessionRequest = {
//   success: boolean;
// };

// export const CheckSessionRequest = async () => {
//   const res = await nextServer.get<CheckSessionRequest>("/auth/session");
//   return res.data.success;
// };

// // щоб глобальний стан знав про користувача, потрібно зробити GET-запит до /auth/me

// export const getMe = async () => {
//   const { data } = await nextServer.get<User>("/auth/me");
//   return data;
// };

// // запит до API для правильного виходу/Logout  користувача

// export const logout = async (): Promise<void> => {
//   await nextServer.post("/auth/logout");
// };
