// app/profile/edit/page.tsx
// app/(private routes)/profile/edit/page.tsx
"use client";

import AvatarPicker from "@/app/components/AvatarPicker/AvatarPicker";
import { getMe, updateMe, uploadImage } from "@/lib/api/clientApi";
// import { Metadata } from "next";
import React, { useEffect, useState } from "react";

// export const metadata: Metadata = {
//   title: "Edit Profile",
//   description: "Edit your user details and settings",
// };

const EditProfile = () => {
  const [userName, setUserName] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    getMe().then((user) => {
      setUserName(user.userName ?? "");
      setPhotoUrl(user.photoUrl ?? "");
    });
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserName(event.target.value);
  };

  const handleSaveUser = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      // Якщо є новий файл - завантажуємо його
      const newPhotoUrl = imageFile ? await uploadImage(imageFile) : photoUrl;

      // Оновлюємо профіль користувача
      await updateMe({
        userName,
        photoUrl: newPhotoUrl,
      });

      // Оновлюємо локальний стан
      setPhotoUrl(newPhotoUrl);
    } catch (error) {
      console.error("Oops, some error:", error);
    }
  };

  return (
    <div>
      <h1>EditProfile Page</h1>
      <br />
      <AvatarPicker profilePhotoUrl={photoUrl} onChangePhoto={setImageFile} />
      <form onSubmit={handleSaveUser}>
        <input type="text" value={userName} onChange={handleChange} />
        <br />
        <button type="submit">Save user</button>
      </form>
    </div>
  );
};

export default EditProfile;
