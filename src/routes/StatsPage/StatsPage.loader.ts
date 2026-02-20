import { loadJsonArray } from "../../utils/loaders";
import type { User } from "../ProfilePage/ProfilePage";

export function statsLoader():Promise<User> {
  return loadJsonArray('https://jsonplaceholder.typicode.com/users/1');
}