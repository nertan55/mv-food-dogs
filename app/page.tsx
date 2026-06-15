import Image from "next/image";



const produtos = [
  {
    nome: "Golden Premium",
    categoria: "cao",
    imagem: "/golden.png",
    opcoes: [
      { peso: "500g", preco: "R$ 10" },
      { peso: "1kg", preco: "R$ 18" }
    ]
  },
  {
    nome: "Pedigree",
    categoria: "cao",
    imagem: "/pedigree.png",
    opcoes: [
      { peso: "500g", preco: "R$ 10" }
    ]
  },
  {
    nome: "Magnus",
    categoria: "cao",
    imagem: "/magnus.png",
    opcoes: [
      { peso: "500g", preco: "R$ 10" }
    ]
  },
  {
    nome: "Golden Gatos",
    categoria: "gato",
    imagem: "/golden_gatos.png",
    opcoes: [
      { peso: "500g", preco: "R$ 12" }
    ]
  }
];
const racoesCaes = produtos.filter(
  produto => produto.categoria === "cao"
);

const racoesGatos = produtos.filter(
  produto => produto.categoria === "gato"
);

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-cyan-100">
      <div className="max-w-6xl mx-auto p-6">

        <div className="flex justify-center mb-8">
          <Image
            src="/logo.png"
            alt="M&V Food-Dogs"
            width={600}
            height={600}
            priority
            className="mx-auto"
          />
        </div>


        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-blue-100">

          <Image
            src="/banner.png"
            alt="Cachorro e gato"
            width={1200}
            height={600}
            className="w-full"
          />

          <div className="p-8 text-center">
            <h1 className="text-4xl font-extrabold text-blue-900 mb-4">
              Entrega rápida de ração para cães e gatos
            </h1>

            <p className="text-xl text-gray-600 mb-8">
              Venda fracionada de ração para cães e gatos.
              Pedidos a partir de R$ 10 com entrega grátis até 5 km.
            </p>

            <a
              href="https://wa.me/5585999999999"
              target="_blank"
              className="inline-block bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold mb-10 transition"
            >
              Fazer Pedido pelo WhatsApp
            </a>

            <h2 className="text-3xl font-bold mb-8">
              Nossas Rações
            </h2>

            <h3 className="text-3xl font-bold text-center text-blue-800 mb-6">
              🐶 Rações para Cães
            </h3>

            <div className="grid md:grid-cols-3 gap-6">
              {racoesCaes.map((produto) => {
                return (
                  <div
                    key={produto.nome}
                    className="bg-white border border-blue-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition"
                  >

                    <Image
                      src={produto.imagem}
                      alt={produto.nome}
                      width={250}
                      height={250}
                      className="mx-auto mb-4 rounded-lg object-contain h-52"
                    />


                    <h3 className="text-2xl font-bold text-blue-800 mb-4">
                      {produto.nome}
                    </h3>

                    {produto.opcoes.map((opcao) => (
                      <div key={opcao.peso} className="mb-2">
                        <p className="text-gray-700">
                          {opcao.peso} - {opcao.preco}
                        </p>
                      </div>
                    ))}

                    <a
                      href={`https://wa.me/5585986848624?text=${encodeURIComponent(
                        `Olá! Gostaria de comprar ${produto.nome}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg mt-4"
                    >
                      Comprar
                    </a>

                  </div>
                );
              })}
            </div>

            <h3 className="text-3xl font-bold text-center text-green-700 mt-12 mb-6">
              🐱 Rações para Gatos
            </h3>

            <div className="grid md:grid-cols-3 gap-6">
              {racoesGatos.map((produto) => {
                return (
                  <div
                    key={produto.nome}
                    className="bg-white border border-green-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition"
                  >
                    <Image
                      src={produto.imagem}
                      alt={produto.nome}
                      width={250}
                      height={250}
                      className="mx-auto mb-4 rounded-lg object-contain h-52"
                    />

                    <h3 className="text-2xl font-bold text-green-700 mb-4">
                      {produto.nome}
                    </h3>

                    {produto.opcoes.map((opcao) => (
                      <div key={opcao.peso} className="mb-2">
                        <p className="text-gray-700">
                          {opcao.peso} - {opcao.preco}
                        </p>
                      </div>
                    ))}

                    <a
                      href={`https://wa.me/5585999999999?text=${encodeURIComponent(
                        `Olá! Gostaria de comprar ${produto.nome}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg mt-4"
                    >
                      Comprar
                    </a>
                  </div>
                );
              })}

            </div>

            <div className="mt-12 bg-white rounded-xl shadow-lg p-8">

              <h2 className="text-3xl font-bold text-center mb-8">
                Como Funciona
              </h2>

              <div className="mt-12 bg-white rounded-xl shadow-lg p-8 text-center">

                <h2 className="text-3xl font-bold mb-6">
                  Área de Entrega
                </h2>

                <p className="text-xl mb-4">
                  🚚 Entrega grátis até 5 km
                </p>

                <p className="text-lg text-gray-600 mb-2">
                  Pedidos a partir de R$ 10
                </p>

                <p className="text-lg text-gray-600">
                  Acima de 5 km será cobrada taxa adicional conforme a distância.
                </p>

              </div>



              <div className="grid md:grid-cols-4 gap-6 text-center">

                <div>
                  <div className="text-4xl mb-2">🐶</div>
                  <p>Escolha a ração</p>
                </div>

                <div>
                  <div className="text-4xl mb-2">⚖️</div>
                  <p>Escolha a quantidade</p>
                </div>

                <div>
                  <div className="text-4xl mb-2">📱</div>
                  <p>Faça o pedido pelo WhatsApp</p>
                </div>

                <div>
                  <div className="text-4xl mb-2">🚚</div>
                  <p>Receba em casa</p>
                </div>

              </div>

            </div>

          </div>

        </div>



        <footer className="mt-12 bg-blue-900 text-white p-8 text-center">

          <h3 className="text-2xl font-bold mb-4">
            M&V Food-Dogs
          </h3>

          <p>
            Atendimento via WhatsApp
          </p>

          <p>
            Segunda a Sábado
          </p>

          <p>
            08:00 às 18:00
          </p>

        </footer>

        <a
          href="https://wa.me/5585986848624"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white text-3xl p-4 rounded-full shadow-xl"
        >
          💬
        </a>

      </div>



    </main >

  );
}

