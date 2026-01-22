export default function Hero() {
  return (
    <section id="hero" className="h-[80vh] flex flex-col justify-center items-center text-white bg-gradient-to-r from-blue-900 to-blue-700">
      <h2 className="text-4xl md:text-6xl font-bold mb-4">Sócio Desbravador Thiago White</h2>
      <p className="text-lg md:text-2xl mb-6">Sua paixão, nosso legado.</p>
      <button className="bg-yellow-500 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600">
        Assine Agora
      </button>
    </section>
  );
}