export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400 py-16 text-center">
      <div className="max-w-7xl mx-auto px-6">
        <p className="font-serif text-3xl text-stone-200 mb-4">Balaton Premium</p>
        <p className="mb-8 max-w-md mx-auto">Kizárólagos értékesítő partnere a legszebb balatoni telkeknek és birtokoknak.</p>
        <div className="h-px w-16 bg-stone-800 mx-auto mb-8"></div>
        <p className="text-sm tracking-wider">&copy; {new Date().getFullYear()} Balaton Premium. Minden jog fenntartva.</p>
      </div>
    </footer>
  );
}
