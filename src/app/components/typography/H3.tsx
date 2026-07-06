import { ReactNode } from "react";

interface H3Props {
  children: ReactNode;
  element?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export const H3 = ({ children, element = "h3" }: H3Props) => {
  const Tag = element;

  return <Tag className="text-2xl font-bold text-slate-800">{children}</Tag>;
};
