type HeaderProps = {
  fullName: string;
};

export default function Header({ fullName }: HeaderProps) {
  return (
    <div className="mb-10">
      <h1 className="text-6xl font-bold text-emerald-400">
        Welcome back,
      </h1>

      <h2 className="text-4xl mt-4 text-white">
        {fullName} 👋
      </h2>
    </div>
  );
}