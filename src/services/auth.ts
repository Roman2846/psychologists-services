import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";

import { auth } from "../firebase/config";

export const registerUser = async (
  name: string,
  email: string,
  password: string,
) => {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);

  await updateProfile(user, {
    displayName: name,
  });

  return user;
};

export const loginUser = async (email: string, password: string) => {
  const { user } = await signInWithEmailAndPassword(auth, email, password);

  return user;
};

export const logoutUser = async () => {
  await signOut(auth);
};
