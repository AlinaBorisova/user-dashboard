import { useLoaderData } from "react-router";
import style from "./ProfilePage.module.css";

export interface User {
  id: number;
  name: string;
  email: string;
  website: string,
  phone: string,
}

export function ProfilePage() {
  const user = useLoaderData() as User;

  return (
    <>
      <div className={style.userWrap}>
        <p className={style.infoText}>User: {user.name}</p>
        <p className={style.infoText}>Email: {user.email}</p>
      </div>

    </>
  )
}