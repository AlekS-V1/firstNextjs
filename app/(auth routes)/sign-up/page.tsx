// app/(auth routes)/sign-up/page.tsx -  клієнтський компонент із простою формою, де користувач вводить: ім’я користувача, пошту, пароль,

"use client";

import { ApiError } from "@/app/api/api";
import { register, RegisterRequest } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/stores/authStore";
import { useRouter } from "next/navigation";
import { useState } from "react";

const SignUp = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  // Отримуємо метод із стора
  const setUser = useAuthStore((state) => state.setUser);

  const handleSubmit = async (formData: FormData) => {
    try {
      // Типізуємо дані форми
      const formValues = Object.fromEntries(formData) as RegisterRequest;
      // Виконуємо запит
      const res = await register(formValues);
      // Виконуємо редірект або відображаємо помилку
      if (res) {
        //
        // Записуємо користувача у глобальний стан setUser
        setUser(res);
        router.push("/profile");
      } else {
        setError("Invalid email or password");
      }
    } catch (error) {
      setError(
        (error as ApiError).response?.data?.error ??
          (error as ApiError).message ??
          "Oops... some error"
      );
    }
  };
  return (
    <>
      <h1>Sign up</h1>
      <form action={handleSubmit}>
        <label htmlFor="userName">
          Username
          <input type="text" name="userName" required />
        </label>
        <label htmlFor="email">
          Email
          <input type="email" name="email" required />
        </label>
        <label htmlFor="Password">
          Password
          <input type="password" name="password" required />
        </label>
        <button type="submit">Register</button>
      </form>
      {error && <p>{error}</p>}
    </>
  );
};

export default SignUp;
