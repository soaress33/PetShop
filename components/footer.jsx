import { SlidersHorizontal, Instagram, MapPin, Phone } from "lucide-react";

export default function Footer() {

    return (

        <footer className="bg-zinc-900 text-white py-8 md:py-10 border-t border-zinc-800">

            <div className="max-w-7xl mx-auto px-4 text-center">

                <h2 className="text-xl md:text-2xl font-bold mb-2">
                    Armazém da Ração
                </h2>

                <p className="text-sm md:text-base text-zinc-300 mb-4 md:mb-6">
                    Construído com carinho para fortalecer laços e apoiar quem precisa.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6 text-sm mb-6">
                    <a
                        href="https://www.google.com/maps?sca_esv=d7a897ae2fa4bc83&output=search&q=armazem+da+ração+lavras&source=lnms&fbs=ABfTbFVGaQeaqnsRPI5sOMG32Ksz6cz9h3eVUp5ML7qH5WsxvabC1UUZKx25rNd3fIh5KRqHK_56Cvb86KRfqL0LJGfEZCpcNPmnQVeGMGRaJzOyPbV0K42RTvQd7wkgKCwSlrzgRdEOCa9-mjXO6VrISov0uMbLH--AFmxWyaO_CN0WcGR1b-3gAdHKaRb1sqOMa88e3pM31CkWvPURhv2Z1nP0SUehYQ&entry=mc&ved=1t:200715&ictx=111"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 hover:text-orange-500 transition-colors"
                        aria-label="Localização - Armazém da Ração"
                    >
                        <MapPin size={18} />
                        <span className="hidden sm:inline">Armazém da Ração - Lavras</span>
                    </a>

                    <a
                        href="https://instagram.com/armazemdaracao"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 hover:text-orange-500 transition-colors"
                        aria-label="Instagram - armazemdaracao"
                    >
                        <Instagram size={18} />
                        <span className="hidden sm:inline">@armazemdaracao</span>
                    </a>

                    <a href="tel:+5535999999999" className="inline-flex items-center gap-2 hover:text-orange-500 transition-colors" aria-label="Telefone">
                        <Phone size={18} />
                        <span className="hidden sm:inline">(35) 99999-9999</span>
                    </a>

                    <a
                        href="https://github.com/soaress33"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 font-medium text-orange-400 transition hover:bg-orange-500/20 hover:text-orange-300"
                        aria-label="GitHub - soaress33"
                    >
                        <SlidersHorizontal size={16} />
                        <span className="inline">Criado por @soaress33</span>
                    </a>
                </div>

                <p className="text-gray-400 text-sm">
                    © 2026 Armazém da Ração. Todos os direitos reservados.
                </p>

            </div>

        </footer>

    )

}