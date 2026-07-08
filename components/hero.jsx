import Image from "next/image";

export default function Hero() {

    return (

        <section className="bg-orange-500">

            <div className="max-w-7xl mx-auto py-16 md:py-24 grid md:grid-cols-2 items-center px-4">

                <div>

                    <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                        Tudo para o seu pet.
                    </h1>

                    <p className="text-white mt-4 md:mt-6 text-sm md:text-base">
                        Encontre as melhores rações, acessórios e medicamentos.
                    </p>

                    <button className="mt-6 md:mt-8 transition-transform duration-200 bg-white border-2 hover:bg-orange-500 hover:text-white text-orange-500 px-6 md:px-8 py-2 md:py-3 rounded-full">
                        Ver Produtos
                    </button>

                </div>

                <div className="flex justify-center mt-8 md:mt-0">

                    <Image
                        src="/dog.png"
                        width={320}
                        height={320}
                        alt="Cachorro"
                        className="w-40 md:w-[420px] h-auto"
                    />

                </div>

            </div>

        </section>

    )

}