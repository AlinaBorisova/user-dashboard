import { useLoaderData } from "react-router";
import style from "./StatsPage.module.css";
import type { User } from "../ProfilePage/ProfilePage";

export function StatsPage() {
  const user = useLoaderData() as User;

  return (
    <>
      <div className={style.userWrap}>
        <p className={style.infoText}>User: {user.name}</p>
        <p className={style.infoText}>Email: {user.email}</p>
        <p className={style.infoText}>Phone: {user.phone}</p>
        <p className={style.infoText}>Website: {user.website}</p>
      </div>

    </>
  )
}