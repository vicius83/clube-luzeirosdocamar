const plans = [
  { name: "Safira", price: "R$19,90/mês", color: "bg-blue-100" },
  { name: "Esmeralda", price: "R$39,90/mês", color: "bg-green-100" },
  { name: "Rubi", price: "R$59,90/mês", color: "bg-red-100" },
  { name: "Diamante", price: "R$99,90/mês", color: "bg-gray-100" },
];

export default function Plans() {
  return (
    <section id="plans" className="py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-10">Conheça os Planos</h2>
      <div className="grid md:grid-cols-4 gap-6 px-6">
        {plans.map((plan) => (
          <div key={plan.name} className={`p-6 rounded-lg shadow-lg ${plan.color}`}>
            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
            <p className="text-lg mb-4">{plan.price}</p>
            <button className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-700">
              Assinar
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}