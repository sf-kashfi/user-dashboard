import { del, get, put } from "./RequestProvider";

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export const fetchUsers = () => get<User[]>("/users");
export const fetchUserById = (id: string) => get<User>(`/users/${id}`);
export const deleteUserById = (id: number) => del<void>(`/users/${id}`);
export const editUserById = (id: number, body: Partial<User>) =>
  put<User>(`/users/${id}`, body);
