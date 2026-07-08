export default function Services() {

    return (

        <section className="py-20 bg-gray-100">

            <div className="max-w-7xl mx-auto">

                <h2 className="text-4xl font-bold text-orange-600 text-center mb-12">
                    Serviços
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

                    <div className="bg-white p-8 rounded-xl shadow-lg border border-orange-100 hover:shadow-xl transition-shadow duration-200">
                        <h3 className="font-bold text-xl text-gray-900">Banho</h3>
                        <p className="text-gray-600">Banho completo para cães e gatos.</p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-lg border border-orange-100 hover:shadow-xl transition-shadow duration-200">
                        <h3 className="font-bold text-xl text-gray-900">Tosa</h3>
                        <p className="text-gray-600">Tosa higiênica e estética.</p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-lg border border-orange-100 hover:shadow-xl transition-shadow duration-200">
                        <h3 className="font-bold text-xl text-gray-900">Vacinação</h3>
                        <p className="text-gray-600">Proteja a saúde do seu pet.</p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-lg border border-orange-100 hover:shadow-xl transition-shadow duration-200">
                        <h3 className="font-bold text-xl text-gray-900">Consulta</h3>
                        <p className="text-gray-600">Avaliação veterinária para garantir bem-estar.</p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-lg border border-orange-100 hover:shadow-xl transition-shadow duration-200">
                        <h3 className="font-bold text-xl text-gray-900">Entrega</h3>
                        <p className="text-gray-600">Entrega rápida de produtos direto na sua casa.</p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-lg border border-orange-100 hover:shadow-xl transition-shadow duration-200">
                        <h3 className="font-bold text-xl text-gray-900">Hospedagem</h3>
                        <p className="text-gray-600">Acomodação segura e confortável para seu pet.</p>
                    </div>

                </div>

            </div>

        </section>

    )

}