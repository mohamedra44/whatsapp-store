import { ShoppingBag, Search } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-store-dark text-white p-4 sticky top-0 z-50 border-b border-gray-700">
      <div className="container mx-auto flex justify-between items-center">
        {/* الأيقونات الجانبية */}
        <div className="flex gap-4">
          <div className="relative cursor-pointer">
            <ShoppingBag className="w-6 h-6 text-store-gold" />
            <span className="absolute -top-2 -right-2 bg-white text-store-dark text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              0
            </span>
          </div>
          <Search className="w-6 h-6 cursor-pointer hover:text-store-gold transition" />
        </div>

        {/* اسم البراند */}
        <h1 className="text-2xl font-bold tracking-widest uppercase">
          Abo Rabie <span className="text-store-gold text-sm block text-center font-normal">Store</span>
        </h1>
      </div>
    </nav>
  );
}