import { loadJsonArray } from "../../utils/loaders";
import type { User } from "./ProfilePage";

export function profileLoader():Promise<User> {
  return loadJsonArray('https://jsonplaceholder.typicode.com/users/1');
}