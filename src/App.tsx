import WelcomeBanner from './components/WelcomeBanner';
import Hero from './components/Hero';
import PlotSection from './components/PlotSection';
import Gallery from './components/Gallery';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A] font-sans selection:bg-[#1A1A1A] selection:text-white">
      <WelcomeBanner />
      <Hero />
      
      <main>
        <PlotSection 
          id="plot-1"
          title="Tihanyi Örökpanorámás Birtok"
          address="8237 Tihany, Kiserdő-telep"
          description="Egyedülálló lehetőség Tihany legkeresettebb részén. A telek zavartalan, örökpanorámát kínál a Balatonra, tökéletes választás egy luxusvilla felépítéséhez."
          mapQuery="Tihany, Hungary"
          videoUrl="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
          kpis={[
            { label: 'Telekméret', value: '1 450 m²' },
            { label: 'Beépíthetőség', value: '15%' },
            { label: 'Közművek', value: 'Teljes' },
            { label: 'Panoráma', value: 'Balatoni' },
          ]}
          reversed={false}
        />
        
        <PlotSection 
          id="plot-2"
          title="Balatonfüredi Prémium Építési Terület"
          address="8230 Balatonfüred, Arács"
          description="Kiváló adottságokkal rendelkező, enyhén lejtős építési terület Balatonfüred elegáns, csendes részén, sétatávolságra a parttól és a sétánytól."
          mapQuery="Balatonfüred, Hungary"
          videoUrl="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
          kpis={[
            { label: 'Telekméret', value: '980 m²' },
            { label: 'Beépíthetőség', value: '20%' },
            { label: 'Közművek', value: 'Teljes' },
            { label: 'Távolság a parttól', value: '800 m' },
          ]}
          reversed={true}
        />
        
        <PlotSection 
          id="plot-3"
          title="Csopaki Szőlőbirtok és Telek"
          address="8229 Csopak, Öreghegy"
          description="Autentikus balaton-felvidéki hangulatot árasztó birtok, gondozott szőlővel és lenyűgöző kilátással. Ideális választás borászat vagy exkluzív nyaraló céljára."
          mapQuery="Csopak, Hungary"
          videoUrl="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
          kpis={[
            { label: 'Telekméret', value: '2 200 m²' },
            { label: 'Beépíthetőség', value: '10%' },
            { label: 'Közművek', value: 'Víz, Villany' },
            { label: 'Extrák', value: 'Termő szőlő' },
          ]}
          reversed={false}
        />
        
        <Gallery />
        <ContactForm />
      </main>
      
      <Footer />
    </div>
  );
}

