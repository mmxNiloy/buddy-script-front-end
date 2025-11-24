"use client";

import { createContext } from "react";

type ContextProps = {
  setImage: (file: File) => void;
};

export const CreatePostFormContext = createContext<ContextProps>({
  setImage: () => {},
});
