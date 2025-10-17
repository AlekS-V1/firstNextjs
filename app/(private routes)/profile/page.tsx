// app/profile/page.tsx
// app/(private routes)/profile/page.tsx

import { getServerMe } from "@/lib/api/serverApi";
import Link from "next/link";

const Profile = async () => {
  const user = await getServerMe();
  return (
    <section>
      <div>
        <h1>My Profile</h1>
        <br />
        <Link href="/profile/edit">Edit profile</Link>
      </div>
      <br />
      <div>
        <h2>Name: {user.userName}</h2>
        <h3>Email: {user.email}</h3>
        <br />
        <p>
          Some description: Lorem, ipsum dolor sit amet consectetur adipisicing
          elit. Cumque non quis, vero consectetur eum at commodi facere error,
          laborum, rerum labore corrupti neque veritatis sed minima et nam.
          Autem, cumque.
        </p>
      </div>
    </section>
  );
};

export default Profile;
