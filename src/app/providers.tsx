"use client";
import { Provider } from "react-redux";
import { store } from "./store/store";

export default function Providers({ children }: { children: React.ReactNode }) {
  const provider = <Provider store={store}>{children}</Provider>;
  return provider;
}