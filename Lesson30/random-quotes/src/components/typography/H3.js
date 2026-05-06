export const H3 = ({ children, element = "h3" }) => {
  const Tag = element;
  return <Tag className="text-2xl font-bold text-slate-800">{children}</Tag>;
};
