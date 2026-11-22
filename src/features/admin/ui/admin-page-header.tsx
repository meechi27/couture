interface AdminPageHeaderProps {
  title: string;
}

export function AdminPageHeader({ title }: AdminPageHeaderProps) {
  return (
    <h1 className="text-3xl font-bold tracking-tight mb-8">{title}</h1>
  );
}
