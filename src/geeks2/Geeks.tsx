import React, { useState, useEffect } from 'react';

const typeColors = {
  grass: 'bg-emerald-500 shadow-emerald-200',
  fire: 'bg-orange-500 shadow-orange-200',
  water: 'bg-blue-500 shadow-blue-200',
  bug: 'bg-lime-500 shadow-lime-200',
  normal: 'bg-slate-400 shadow-slate-200',
  poison: 'bg-purple-500 shadow-purple-200',
  electric: 'bg-yellow-400 shadow-yellow-200',
  ground: 'bg-amber-600 shadow-amber-200',
  fairy: 'bg-pink-400 shadow-pink-200',
  fighting: 'bg-red-700 shadow-red-200',
  psychic: 'bg-rose-400 shadow-rose-200',
  rock: 'bg-zinc-500 shadow-zinc-200',
  ghost: 'bg-indigo-700 shadow-indigo-200',
  ice: 'bg-cyan-400 shadow-cyan-200',
  dragon: 'bg-violet-600 shadow-violet-200',
};

export default function Pokedex() {
  const [allPokemon, setAllPokemon] = useState([]);
  const [filteredPokemon, setFilteredPokemon] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedPoke, setSelectedPoke] = useState(null);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100');
        const data = await response.json();
        const detailedData = await Promise.all(
          data.results.map(async (item) => {
            const res = await fetch(item.url);
            return await res.json();
          })
        );
        setAllPokemon(detailedData);
        setFilteredPokemon(detailedData);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchPokemons();
  }, []);

  useEffect(() => {
    const results = allPokemon.filter(p =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredPokemon(results);
  }, [searchTerm, allPokemon]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-slate-50">
        <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F2F5] pb-10">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 py-4 shadow-sm">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <h1 className="text-3xl font-black tracking-tighter">Poké<span className="text-red-500">Dex</span></h1>
          <input
            type="text"
            placeholder="Поиск покемона..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-md px-5 py-2 bg-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-red-500 transition-all"
          />
        </div>
      </header>

      <main className="container mx-auto px-6 mt-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredPokemon.map((poke) => (
            <div
              key={poke.id}
              onClick={() => setSelectedPoke(poke)}
              className="group cursor-pointer bg-white rounded-[2rem] p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-red-100"
            >
              <div className="relative aspect-square rounded-2xl bg-slate-50 mb-3 flex items-center justify-center">
                <span className="absolute top-2 left-3 text-slate-200 font-black text-xl">#{poke.id}</span>
                <img src={poke.sprites.other['official-artwork'].front_default} alt={poke.name} className="w-28 h-28 z-10 drop-shadow-lg group-hover:scale-110 transition duration-500" />
              </div>
              <h2 className="text-lg font-bold capitalize text-center mb-2">{poke.name}</h2>
              <div className="flex justify-center gap-1">
                {poke.types.map((t) => (
                  <span key={t.type.name} className={`px-3 py-0.5 text-[9px] font-black text-white uppercase rounded-lg ${typeColors[t.type.name]}`}>{t.type.name}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* FIXED MODAL */}
      {selectedPoke && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          onClick={() => setSelectedPoke(null)}
        >
          <div 
            className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden relative shadow-2xl flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header of Modal */}
            <div className={`shrink-0 h-32 w-full ${typeColors[selectedPoke.types[0].type.name]} relative transition-colors`}>
              <button 
                onClick={() => setSelectedPoke(null)}
                className="absolute top-4 right-4 z-30 w-8 h-8 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all"
              >✕</button>
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
                <img src={selectedPoke.sprites.other['official-artwork'].front_default} className="w-32 h-32 drop-shadow-2xl" alt={selectedPoke.name} />
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto pt-14 pb-8 px-6 custom-scrollbar">
              <div className="text-center mb-6">
                <h2 className="text-3xl font-black capitalize text-slate-800">{selectedPoke.name}</h2>
                <p className="text-slate-400 font-bold text-sm tracking-widest mt-1">N° {String(selectedPoke.id).padStart(3, '0')}</p>
                <div className="flex justify-center gap-2 mt-3">
                  {selectedPoke.types.map((t) => (
                    <span key={t.type.name} className={`px-4 py-1 rounded-xl text-white font-black uppercase text-[10px] ${typeColors[t.type.name]}`}>{t.type.name}</span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-8">
                <div className="bg-slate-50 p-3 rounded-2xl text-center">
                  <p className="text-[9px] text-slate-400 font-black uppercase">Вес</p>
                  <p className="font-bold text-slate-700">{selectedPoke.weight / 10} кг</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl text-center">
                  <p className="text-[9px] text-slate-400 font-black uppercase">Рост</p>
                  <p className="font-bold text-slate-700">{selectedPoke.height / 10} м</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl text-center">
                  <p className="text-[9px] text-slate-400 font-black uppercase">Опыт</p>
                  <p className="font-bold text-slate-700">{selectedPoke.base_experience}</p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-center font-black uppercase text-[10px] tracking-widest text-slate-400 mb-4">Характеристики</h3>
                {selectedPoke.stats.map((s) => (
                  <div key={s.stat.name} className="flex items-center gap-3">
                    <p className="w-24 text-[9px] font-black uppercase text-slate-500 truncate">{s.stat.name.replace('-', ' ')}</p>
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${typeColors[selectedPoke.types[0].type.name]}`}
                        style={{ width: `${Math.min(100, (s.base_stat / 150) * 100)}%` }}
                      ></div>
                    </div>
                    <p className="w-6 text-[10px] font-black text-slate-600 text-right">{s.base_stat}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Добавь этот стиль в свой CSS файл или в style тег */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #E2E8F0; border-radius: 10px; }
      `}</style>
    </div>
  );
}