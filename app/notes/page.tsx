// app/notes/page.tsx


import { getNotes } from "@/lib/api"; // 1. Імпортуємо функцію
import NoteList from "../components/NoteList/NoteList";

const Notes = async () => {           // 2. Робимо фукнцію асинхронною
  const response = await getNotes();     // 3. Виконуємо запит
  console.log("notes", response);

  return (
    <section>
      <h1>Note List</h1>
      {response?.notes?.length > 0 && <NoteList notes={response.notes} />}
    </section>
  );
};

export default Notes;
