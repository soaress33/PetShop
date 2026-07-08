import { Menu } from "lucide-react";

export default function Header() {
    return (

        <header className="w-full bg-white shadow-sm">

            <div className="max-w-7xl mx-auto px-4 h-16 md:h-20 flex justify-between items-center">

                <h1 className="text-2xl md:text-3xl font-bold text-orange-500">
                    Armazém da Ração
                </h1>

                <nav className="hidden sm:flex text-orange-500 font-bold gap-6 md:gap-8">
                    <a href="#" className="text-sm md:text-base">Início</a>
                    <a href="#" className="text-sm md:text-base">Serviços</a>
                    <a href="#" className="text-sm md:text-base">Produtos</a>
                    <a href="#" className="text-sm md:text-base">Contato</a>
                </nav>

                <button className="sm:hidden p-2 text-orange-500" aria-label="Menu">
                    <Menu size={20} />
                </button>

            </div>

        </header>

    )
}