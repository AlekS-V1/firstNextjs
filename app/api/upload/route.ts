// app/api/upload/route.ts -  хендлер завантаження файлу на сервер

import { cookies } from "next/headers";
import { api, ApiError } from "../api";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const cookieStore = await cookies();
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "Invalid file provided" },
        { status: 400 }
      );
    }

    console.log(
      "Uploading file:",
      file.name,
      "Size:",
      file.size,
      "Type:",
      file.type
    );

    // Створюємо нову FormData для надсилання на бекенд
    const backendFormData = new FormData();
    backendFormData.append("file", file);

    const { data } = await api.post("/upload", backendFormData, {
      headers: {
        Cookie: cookieStore.toString(),
        "Content-Type": "multipart/form-data",
      },
      maxBodyLength: Infinity, // Дозволяємо великі файли
      maxContentLength: Infinity,
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          (error as ApiError).response?.data?.error ??
          (error as ApiError).message,
      },
      { status: (error as ApiError).status }
    );
  }
}
