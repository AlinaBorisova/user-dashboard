import { useState, useRef } from "react";
import style from "./SettingsPage.module.css";
import { useLoaderData } from "react-router";
import { updateUserElem } from "../../utils/loaders";
import type { User } from "../ProfilePage/ProfilePage";

export function SettingsPage() {
  const user = useLoaderData<User>();
  const [currentName, setCurrentName] = useState(user.name);
  const nameRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async () => {
    if (nameRef.current) {
      const newName = nameRef.current.value;

      try {
        const result = await updateUserElem(
          'https://jsonplaceholder.typicode.com/users/', 
          user.id, 
          newName
        );
        console.log("Данные на сервере обновлены:", result);
        setCurrentName(result.name);
      } catch (error) {
        console.error("Ошибка при обновлении:", error);
      }
    }
    
  }

  return (
    <section className={style.settingsWrap}>
      <h2 className={style.title}>SettingsPage</h2>
      <p className={style.text}>You can change your name, just enter name in this input</p>
      <form className={style.form} onSubmit={(e) => e.preventDefault()}>
        <input ref={nameRef} defaultValue={currentName} name="name" type="text" className={style.input} />
        <button type="button" className={style.button} onClick={handleSubmit}>Change</button>
      </form>
    </section>
  )
}