import Image from "next/image";

export default function Products() {

    return (

        <section className="py-20">

            <div className="max-w-7xl mx-auto">

                <h2 className="text-4xl font-bold text-center mb-12">
                    Produtos
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

                    <div className="bg-white rounded-3xl shadow-lg border border-orange-100 p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 text-center">

                        <div className="mx-auto w-32 md:w-48 h-32 md:h-48 rounded-3xl bg-orange-50 p-3 md:p-4 flex items-center justify-center">
                            <Image
                                src="/racao.png"
                                width={160}
                                height={160}
                                alt="Pacote de ração premium"
                                className="rounded-3xl object-contain"
                            />
                        </div>

                        <h3 className="font-bold mt-6 text-gray-900">
                            Ração Premium
                        </h3>

                        <p className="text-orange-600 font-extrabold mt-3">
                            R$ 189,90
                        </p>

                    </div>

                    <div className="bg-white rounded-3xl shadow-lg border border-orange-100 p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 text-center">

                        <div className="mx-auto w-32 md:w-48 h-32 md:h-48 rounded-3xl bg-orange-50 p-3 md:p-4 flex items-center justify-center">
                            <Image
                                src="/coleira.png"
                                width={160}
                                height={160}
                                alt="Coleira"
                                className="rounded-3xl object-contain"
                            />
                        </div>

                        <h3 className="font-bold mt-6 text-gray-900">
                            Coleira
                        </h3>

                        <p className="text-orange-600 font-extrabold mt-3">
                            R$ 79,90
                        </p>

                    </div>

                    <div className="bg-white rounded-3xl shadow-lg border border-orange-100 p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 text-center">

                        <div className="mx-auto w-32 md:w-48 h-32 md:h-48 rounded-3xl bg-orange-50 p-3 md:p-4 flex items-center justify-center">
                            <Image
                                src="/brinquedo.png"
                                width={160}
                                height={160}
                                alt="Brinquedo"
                                className="rounded-3xl object-contain"
                            />
                        </div>

                        <h3 className="font-bold mt-6 text-gray-900">
                            Brinquedo
                        </h3>

                        <p className="text-orange-600 font-extrabold mt-3">
                            R$ 39,90
                        </p>

                    </div>

                    <div className="bg-white rounded-3xl shadow-lg border border-orange-100 p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 text-center">

                        <div className="mx-auto w-32 md:w-48 h-32 md:h-48 rounded-3xl bg-orange-50 p-3 md:p-4 flex items-center justify-center">
                            <Image
                                src="/gato.png"
                                width={160}
                                height={160}
                                alt="Ração para Gatos"
                                className="rounded-3xl object-contain"
                            />
                        </div>

                        <h3 className="font-bold mt-6 text-gray-900">
                            Ração para Gatos
                        </h3>

                        <p className="text-orange-600 font-extrabold mt-3">
                            R$ 159,90
                        </p>

                    </div>

                    <div className="bg-white rounded-3xl shadow-lg border border-orange-100 p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 text-center">

                        <div className="mx-auto w-32 md:w-48 h-32 md:h-48 rounded-3xl bg-orange-50 p-3 md:p-4 flex items-center justify-center">
                            <Image
                                src="/osso.png"
                                width={160}
                                height={160}
                                alt="Coleira com LED"
                                className="rounded-3xl object-contain"
                            />
                        </div>

                        <h3 className="font-bold mt-6 text-gray-900">
                            Osso 
                        </h3>

                        <p className="text-orange-600 font-extrabold mt-3">
                            R$ 119,90
                        </p>

                    </div>

                    <div className="bg-white rounded-3xl shadow-lg border border-orange-100 p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 text-center">

                        <div className="mx-auto w-32 md:w-48 h-32 md:h-48 rounded-3xl bg-orange-50 p-3 md:p-4 flex items-center justify-center">
                            <Image
                                src="/cama.png"
                                width={160}
                                height={160}
                                alt="Cama para Cachorro"
                                className="rounded-3xl object-contain"
                            />
                        </div>

                        <h3 className="font-bold mt-6 text-gray-900">
                            Cama para Cachorro
                        </h3>

                        <p className="text-orange-600 font-extrabold mt-3">
                            R$ 99,90
                        </p>

                    </div>

                </div>

            </div>

        </section>

    )

}