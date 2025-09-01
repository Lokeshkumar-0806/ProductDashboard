export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r p-4 hidden md:block">
      <div className="text-lg font-bold mb-6">Weecom</div>
      <nav>
        <a className="block py-2 hover:bg-slate-50 rounded px-2">Dashboard</a>
        <a className="block py-2 hover:bg-slate-50 rounded px-2">Products</a>
      </nav>
    </aside>
  );
}
