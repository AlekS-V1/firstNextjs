// app/api/categories/route.ts - виконуємо запит, так, щоб він звертався вже не до зовнішнього API, а до Next-сервера
// та повинен експортувати функції на основі існуючого запиту, наприклад для отримання категорій

import { NextResponse } from "next/server";
import { api, ApiError } from "../api";

export async function GET() {
  try {
    const { data } = await api("/categories");

    // Повертаємо те, що відповів бекенд через метод json

    return NextResponse.json(data); // NextResponse - це розширення стандартного Web Response з додатковими методами Next.js, і дозволяє легко повертати JSON-дані.
  } catch (error) {
    // У випадку помилки — повертаємо обʼєкт з помилкою

    return NextResponse.json(
      {
        error:
          (error as ApiError).response?.data?.error ??
          (error as ApiError).message,
      },
      {
        status: (error as ApiError).status,
      }
    );
  }
}
