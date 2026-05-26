import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Beaker,
  CheckCircle2,
  CircuitBoard,
  Cpu,
  Droplets,
  Factory,
  Flame,
  Gauge,
  Globe2,
  Hammer,
  Headphones,
  HeartPulse,
  Mail,
  MapPin,
  Mountain,
  Phone,
  Settings,
  ShieldCheck,
  Truck,
  Utensils,
  Wrench,
  Zap,
} from 'lucide-react';

const logoSrc = '/assets/miringa-logo.png';

const heroSlides = [
  {
    label: 'Dujų ir naftos pramonė',
    title: 'Sprendimai aukštų reikalavimų',
    accent: 'pramonei',
    text: 'Įranga, atsarginės dalys ir komponentai naftos, dujų bei procesų pramonės objektams.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=2200&q=85',
  },
  {
    label: 'Maisto ir gėrimų pramonė',
    title: 'Patikima įranga gamybos',
    accent: 'procesams',
    text: 'Komponentai gamybos linijoms, procesų valdymui, automatizavimui ir techninei priežiūrai.',
    image: 'https://images.unsplash.com/photo-1581093806997-124204d9fa9d?auto=format&fit=crop&w=2200&q=85',
  },
  {
    label: 'Energetikos pramonė',
    title: 'Techniniai sprendimai energetikos',
    accent: 'objektams',
    text: 'Tiekimo sprendimai energijos gamybos, paskirstymo ir infrastruktūros projektams.',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=2200&q=85',
  },
  {
    label: 'Vandens ir nuotekų tvarkymas',
    title: 'Įranga vandens ir nuotekų',
    accent: 'sistemoms',
    text: 'Siurbliai, automatikos komponentai, matavimo ir kontrolės įranga vandens infrastruktūrai.',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=2200&q=85',
  },
  {
    label: 'Chemijos pramonė',
    title: 'Komponentai procesų ir chemijos',
    accent: 'pramonei',
    text: 'Sprendimai procesų valdymui, matavimui, saugai ir patikimam įrangos darbui.',
    image: 'https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=2200&q=85',
  },
  {
    label: 'Gamybos procesų automatizavimas',
    title: 'Automatika efektyvesnei',
    accent: 'gamybai',
    text: 'PLC, jutikliai, valdymo moduliai, dažnio keitikliai ir kiti automatikos komponentai.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=85',
  },
  {
    label: 'Medicinos pramonė',
    title: 'Tikslūs komponentai aukštos kokybės',
    accent: 'įrangai',
    text: 'Patikimi techniniai komponentai, matavimo sprendimai ir procesų kontrolės įranga.',
    image: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df7b?auto=format&fit=crop&w=2200&q=85',
  },
  {
    label: 'Metalo apdirbimo pramonė',
    title: 'Įranga intensyviems gamybos',
    accent: 'procesams',
    text: 'Varikliai, pavaros, automatikos komponentai ir atsarginės dalys metalo apdirbimo įmonėms.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=2200&q=85',
  },
  {
    label: 'Kasybos pramonė',
    title: 'Sprendimai sudėtingoms darbo',
    accent: 'sąlygoms',
    text: 'Tvirta įranga, techniniai komponentai ir tiekimo sprendimai sunkiajai pramonei.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=2200&q=85',
  },
];

const featureCards = [
  {
    icon: Award,
    title: 'Aukšta kokybė',
    text: 'Bendradarbiaujame tik su patikimais gamintojais ir tiekiame aukščiausios kokybės įrangą.',
  },
  {
    icon: Settings,
    title: 'Platus asortimentas',
    text: 'Siūlome platų pramoninės įrangos, atsarginių dalių ir automatikos sprendimų pasirinkimą.',
  },
  {
    icon: Truck,
    title: 'Patikimas tiekimas',
    text: 'Užtikriname stabilų įrangos ir komponentų tiekimą pagal projekto poreikius.',
  },
  {
    icon: Headphones,
    title: 'Techninė pagalba',
    text: 'Mūsų komanda pasiruošusi padėti išsirinkti tinkamiausius techninius sprendimus.',
  },
];

const productCards = [
  {
    icon: Cpu,
    title: 'Pramoninė automatika',
    text: 'Valdikliai, jutikliai, dažnio keitikliai, relės, maitinimo šaltiniai ir kiti automatikos komponentai.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85',
  },
  {
    icon: Zap,
    title: 'Elektriniai varikliai',
    text: 'Elektriniai varikliai, pavaros, reduktoriai ir sprendimai gamybos bei techninės priežiūros poreikiams.',
    image: 'https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?auto=format&fit=crop&w=1200&q=85',
  },
  {
    icon: Settings,
    title: 'Siurbliai ir įranga',
    text: 'Pramoniniai siurbliai, mazgai, įrenginiai ir susijusios dalys įvairioms pramonės šakoms.',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=85',
  },
  {
    icon: Wrench,
    title: 'Atsarginės dalys',
    text: 'Ieškome reikiamų dalių pagal gamintoją, kodą, parametrus ar nuotrauką ir siūlome alternatyvas.',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85',
  },
  {
    icon: Gauge,
    title: 'Valdymo ir matavimo įranga',
    text: 'Matavimo, kontrolės, stebėjimo ir procesų valdymo komponentai pramonės objektams.',
    image: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df7b?auto=format&fit=crop&w=1200&q=85',
  },
  {
    icon: Flame,
    title: 'Naftos ir dujų įranga',
    text: 'Komponentai energetikos, naftos, dujų ir procesų pramonės įmonėms.',
    image: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1200&q=85',
  },
];

const industries = [
  {
    icon: Flame,
    title: 'Dujų ir naftos pramonė',
    image: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=900&q=85',
  },
  {
    icon: Utensils,
    title: 'Maisto ir gėrimų pramonė',
    image: 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=900&q=85',
  },
  {
    icon: Zap,
    title: 'Energetikos pramonė',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=85',
  },
  {
    icon: Droplets,
    title: 'Vandens ir nuotekų tvarkymo įmonės',
    image: 'https://images.unsplash.com/photo-1583912267550-d6c2acb9a5e5?auto=format&fit=crop&w=900&q=85',
  },
  {
    icon: Beaker,
    title: 'Chemijos pramonė',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=85',
  },
  {
    icon: CircuitBoard,
    title: 'Gamybos procesų automatizavimas',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85',
  },
  {
    icon: HeartPulse,
    title: 'Medicinos pramonė',
    image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=85',
  },
  {
    icon: Hammer,
    title: 'Metalo apdirbimo pramonė',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=85',
  },
  {
    icon: Mountain,
    title: 'Kasybos pramonė',
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=900&q=85',
  },
];

const manufacturers = [
  { name: 'SIEMENS', url: 'https://dcc-data-extract.s3.us-east-1.amazonaws.com/DCCRepository/dcc/69049ea558287e8399bed595/6904a01958287e8399c7d5a5/2/ic21-cppc-06000-0921.pdf?030526' },
  { name: 'ABB', url: 'https://www.abb.com/global/en' },
  { name: 'Schneider Electric', url: 'https://www.se.com/uk/en/work/products/low-voltage-products-and-systems/' },
  { name: 'WEG', url: 'https://static.weg.net/medias/downloadcenter/h14/h8f/WEG-standard-stock-catalog-complete-catalog-us100-brochure-english.pdf' },
  { name: 'Grundfos', url: 'https://product-selection.grundfos.com/products?tab=all' },
  { name: 'KSB', url: 'https://www.ksb.com/en-us/product/product-catalog' },
  { name: 'SEW-Eurodrive', url: 'https://www.seweurodrive.com/os/catalog/default.aspx?country=BY&language=en_US' },
  { name: 'OMRON', url: 'https://industrial.omron.eu/en/products' },
  { name: 'FESTO', url: 'https://www.festo.com/lt/en/c/products-id_pim1/' },
  { name: 'SMC', url: 'https://www.smcpneumatics.com/pdfs/smc/70main.pdf' },
  { name: 'Danfoss', url: 'https://store.danfoss.com/en/catalog' },
  { name: 'Phoenix Contact', url: 'https://www.phoenixcontact.com/en-pc/service-and-support/catalogs-and-brochures' },
  { name: 'IFM', url: 'https://www.ifm.com/lt/en' },
  { name: 'Lenze', url: 'https://www.lenze.com/en-de/products' },
  { name: 'Bonfiglioli', url: 'https://www.bonfiglioli.com/international/usefulDocuments/product-catalogue_parallel-shaft-gearmotors---units_hdp_nema_eng_r00_0.pdf' },
  { name: 'SKF', url: 'https://cdn.skfmediahub.skf.com/api/public/0901d196802809de/pdf_preview_medium/0901d196802809de_pdf_preview_medium.pdf' },
  { name: 'WILO', url: 'https://cms.media.wilo.com/cdndoc/wilo753048/10487913/wilo753048.pdf' },
  { name: 'Kieback&Peter GmbH', url: 'https://www.kieback-peter.com/en/products/' },
  { name: 'HONEYWELL', url: 'https://automation.honeywell.com/us/en/services/personal-protective-equipment' },
  { name: 'BELIMO', url: 'https://www.belimo.com/mam/europe/Web/pics_images/cannes_belimo_product-range-2025_brochure_a4_emea_en-gb.pdf' },
  { name: 'THERMON', url: 'https://thermon.com/products/' },
  { name: 'RUFFNECK', url: 'https://content.thermon.com/pdf/Ruffneck/Catalog/Ruffneck_Complete.pdf' },
  { name: 'EBRO ARMATUREN', url: 'https://www.ebro-armaturen.com/en/products/' },
  { name: 'SCHISCHEK', url: 'https://www.rotork.com/en/about-us/our-brands/schischek' },
  { name: 'EATON', url: 'https://www.eaton.com/us/en-us/support/download-center/catalogs.html' },
  { name: 'EATON / CEAG', url: 'https://www.eaton.com/de/en-gb/products/safety-security-emergency-communications/emergency-lighting/choose-product.html' },
  { name: 'COOPER CROUSE', url: 'https://www.eaton.com/us/en-us/company/about-us/our-heritage/crouse-hinds-series.html' },
  { name: 'EBMPAPST', url: 'https://www.ebmpapst.com/de/en/support/downloads/brochures-and-catalogs.html' },
  { name: 'ENERSYS', url: 'https://www.enersys.com/en/our-products/' },
  { name: 'ARMACELL', url: 'https://www.armacell.com/sites/default/files/2025/02/19/20250110_Product%20catalogue_en-NL_web.pdf' },
  { name: 'THERMOENGINEERING SRL', url: 'https://www.thermoengineering.it/en/products.html' },
  { name: 'EVIRO', url: 'https://www.eviro.com/products.html' },
  { name: 'TESTO', url: 'https://pdf.directindustry.com/pdf/testo-5240.html' },
  { name: 'ASCO', url: 'https://discreteautomation.emerson.com/brands/asco' },
  { name: 'PARKER', url: 'https://www.parker.com/content/dam/Parker-com/Literature/Tube-Fittings-Division/4300_Catalog_Cover.pdf' },
  { name: 'VEGA', url: 'https://www.vega.com/en-us/products/product-catalog' },
  { name: 'WENGLOR', url: 'https://www.wenglor.com/en/' },
  { name: 'UWT Level Control', url: 'https://www.uwtgroup.com/en/products.html' },
  { name: 'RSTAHL', url: 'https://r-stahl.com/en/us/products/' },
  { name: 'HUBBEL / CHALMIT', url: 'https://www.hubbell.com/chalmit/en/search?activeTabTitle=Products' },
  { name: 'ROPER PUMPS', url: 'https://roperpumps.com/products/' },
  { name: 'SICK', url: 'https://www.sick.com/gb/en/products/c/g568268' },
  { name: 'LOWARA PUMP', url: 'https://www.xylem.com/siteassets/campaigns/oceania/lowara-campaign-landing-page/pump-selection-guide-_-master-minus-as4020-email-version.pdf' },
  { name: 'PILZ', url: 'https://www.pilz.com/en-INT/products' },
  { name: 'Schmoll Maschinen GmbH', url: 'https://www.schmoll-maschinen.de/fileadmin/Content/Datasheets/Schmoll_Brochure_2024.pdf' },
  { name: 'ProMinent GmbH', url: 'https://prominent.picturepark.com/v/1qWslqfB/Product_Overview_en_2026.pdf' },
  { name: 'BAC VALVES', url: 'https://www.bacvalves.com/en/products' },
  { name: 'Stewart-Buchanan Gauges Ltd', url: 'https://www.stewarts-group.com/' },
  { name: 'TURCK sensors', url: 'https://www.turck.us/attachment/B1008.pdf' },
  { name: 'B&R Automation', url: 'https://www.br-automation.com/en/products/' },
  { name: 'Expo Technologies', url: 'https://www.expoworldwide.com/products-services/purge-pressurization-systems-electrical-enclosures' },
  { name: 'PENTAIR', url: 'https://www.pentair.eu/files/catalogue/2026/RWT/EN/index.html' },
  { name: 'Huntingdon Fusion Techniques', url: 'https://huntingdonfusion.com/products/' },
  { name: 'GILMORE / PNEU HYDRO', url: 'https://issuu.com/gilmorecomms/docs/pneu-hydro_valve_catalog' },
  { name: 'ZIEHL-ABEGG', url: 'https://www.ziehl-abegg.com/fileadmin/Downloadcenter_NEW/00_englisch%28EN%29_MASTER/X02_Catalogues/Product-range-Axial-fans-english.pdf?srsltid=AfmBOooURlYZCS55pNdUfSPUy2M9yuJUfGeD3S3qB4vISsrw8GXbguT9' },
  { name: 'Hirschmann', url: 'https://www.belden.com/about/connected-brands/hirschmann' },
  { name: 'STENFLEX', url: 'https://www.stenflex.com/en/products.html' },
  { name: 'MASONEILAN', url: 'https://dam.bakerhughes.com/asset/64aa0a08-530e-4a86-99c2-f5a2a97251ef/Masoneilan-Condensed-Catalog-English.pdf' },
  { name: 'TELEDYNE', url: 'https://www.teledyne-ai.com/en-us/Products_/Documents/Brochures/PL000049A%20-%20Product%20Catalog.pdf' },
  { name: 'FOERSTER', url: 'https://foersterindia.com/brochures/Foerster-Main-Catalogue.pdf' },
  { name: 'WOODWARD', url: 'https://www.woodward.com/products/' },
  { name: 'OBSERVATOR', url: 'https://observator.com/products/' },
  { name: 'BARTEC', url: 'https://bartec.com/products-solutions/product-finder/' },
  { name: 'SCHRAMM', url: 'https://www.schramm-gmbh.de/en/downloads' },
  { name: 'HAWKE International', url: 'https://www.hubbell.com/hawke/en' },
  { name: 'LINAK', url: 'https://www.linak.com/products/' },
  { name: 'HARTING', url: 'https://b2b.harting.com/files/livebooks/en/PRD0200000100046/downloads/livebook.pdf' },
  { name: 'STS Sensors', url: 'https://stssensors.com/all-products' },
  { name: 'INELTEH', url: 'https://inelteh.hr/products-page/' },
  { name: 'MGM Electric Motors', url: 'https://www.mgmelectricmotors.com/wp-content/uploads/2025/06/MGM-Brake-motors-general-catalogue-EN-web-A05E2924-1.pdf' },
  { name: 'INTERTEC', url: 'https://www.intertec.info/media/docs/downloads/INTERTEC_Catalog_EN_August_2022.pdf' },
];

function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = heroSlides[activeSlide];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const submitInquiry = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const company = form.get('company') || '';
    const email = form.get('email') || '';
    const message = form.get('message') || '';
    const subject = encodeURIComponent('Užklausa iš miringa.net svetainės');
    const body = encodeURIComponent(`Vardas / įmonė: ${company}\nEl. paštas: ${email}\n\nUžklausa:\n${message}`);
    window.location.href = `mailto:info@miringa.net?subject=${subject}&body=${body}`;
  };

  return (
    <main>
      <section className="hero" id="home">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide.image}
            src={currentSlide.image}
            alt={currentSlide.label}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="heroImage"
          />
        </AnimatePresence>
        <div className="heroOverlay" />
        <div className="blueLine" />

        <header className="navWrap">
          <a className="brand" href="#home" aria-label="Miringa pradžia">
            <img src={logoSrc} alt="Miringa Solutions logotipas" className="brandLogo" />
            <span className="brandText">
              <span>MIRINGA</span>
              <small>SOLUTIONS</small>
            </span>
          </a>

          <nav className="desktopNav" aria-label="Pagrindinė navigacija">
            <a href="#home">Pagrindinis</a>
            <a href="#about">Apie mus</a>
            <a href="#products">Produktai</a>
            <a href="#industries">Pramonės šakos</a>
            <a href="#manufacturers">Gamintojai</a>
            <a href="#contacts">Kontaktai</a>
          </nav>

          <a className="outlineButton navButton" href="#contacts">Susisiekite</a>
        </header>

        <div className="heroContentWrap">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="heroContent"
          >
            <p className="eyebrow"><ShieldCheck size={16} /> {currentSlide.label}</p>
            <h1>{currentSlide.title} <span>{currentSlide.accent}</span></h1>
            <p className="heroText">{currentSlide.text}</p>
            <div className="heroActions">
              <a href="#contacts" className="primaryButton">Gauti pasiūlymą <ArrowRight size={18} /></a>
              <a href="#products" className="secondaryButton">Mūsų produktai</a>
            </div>
            <div className="sliderControls">
              <button aria-label="Ankstesnė skaidrė" onClick={() => setActiveSlide((activeSlide - 1 + heroSlides.length) % heroSlides.length)}><ArrowLeft size={18} /></button>
              <div className="dots" aria-label="Skaidrių indikatoriai">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.label}
                    aria-label={`Rodyti skaidrę: ${slide.label}`}
                    className={index === activeSlide ? 'active' : ''}
                    onClick={() => setActiveSlide(index)}
                  />
                ))}
              </div>
              <button aria-label="Kita skaidrė" onClick={() => setActiveSlide((activeSlide + 1) % heroSlides.length)}><ArrowRight size={18} /></button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="featureStrip" aria-label="Pagrindiniai privalumai">
        <div className="container featureGrid">
          {featureCards.map(({ icon: Icon, title, text }) => (
            <article className="featureCard" key={title}>
              <Icon className="featureIcon" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="products">
        <div className="container sectionIntroGrid">
          <div>
            <p className="sectionLabel">Mūsų sprendimai</p>
            <h2>Kokybiška įranga <span>jūsų verslui</span></h2>
            <p className="sectionText">Platus pramoninės įrangos, atsarginių dalių ir automatizavimo sprendimų asortimentas įvairioms pramonės šakoms.</p>
            <a href="#contacts" className="primaryButton smallButton">Siųsti užklausą <ArrowRight size={18} /></a>
          </div>
          <div className="productsGrid">
            {productCards.map(({ icon: Icon, title, text, image }) => (
              <article className="imageCard productCard" key={title}>
                <img src={image} alt={title} />
                <div className="imageCardOverlay" />
                <div className="imageCardContent">
                  <Icon className="cardIcon" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section darkSection" id="industries">
        <div className="container">
          <p className="sectionLabel">Pramonės šakos</p>
          <h2>Sprendimai įvairioms <span>pramonės šakoms</span></h2>
          <div className="industriesGrid">
            {industries.map(({ icon: Icon, title, image }) => (
              <article className="imageCard industryCard" key={title}>
                <img src={image} alt={title} />
                <div className="imageCardOverlay" />
                <div className="imageCardContent compact">
                  <Icon className="cardIcon" />
                  <h3>{title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="manufacturers">
        <div className="container manufacturersPanel">
          <p className="sectionLabel">Gamintojai</p>
          <h2>Mūsų tiekiami <span>gamintojai</span></h2>
          <p className="sectionText manufacturerText">Paspauskite ant gamintojo pavadinimo, kad atsidarytų katalogas arba oficialus produktų puslapis.</p>
          <div className="manufacturersGrid">
            {manufacturers.map(({ name, url }) => (
              <a key={name} href={url} target="_blank" rel="noreferrer" className="manufacturerLogo" title={`${name} katalogas / produktai`}>
                {name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section aboutContactSection" id="about">
        <div className="container aboutContactGrid">
          <article className="aboutBox">
            <p className="sectionLabel">Apie mus</p>
            <h2>Patikimas pramoninės įrangos tiekimo <span>partneris</span></h2>
            <p><strong>MB „MIRINGA“</strong> — patikimas pramoninės įrangos, automatikos ir atsarginių dalių tiekimo partneris. Dirbame su įvairių pramonės šakų įmonėmis Lietuvoje ir užsienyje, padėdami užtikrinti stabilų gamybos procesų darbą ir efektyvų techninių sprendimų įgyvendinimą.</p>
            <p>Tiekiame pramoninės automatikos komponentus, elektrinius variklius, siurblius, matavimo ir kontrolės įrangą, sprogimui atsparią ATEX įrangą, procesų valdymo sprendimus, atsargines dalis ir techninius komponentus.</p>
            <p>Bendradarbiaujame su žinomais pasauliniais gamintojais, todėl galime pasiūlyti aukštos kokybės produktus naftos ir dujų, energetikos, chemijos, maisto ir gėrimų, vandens ir nuotekų, medicinos, gamybos automatizavimo, metalo apdirbimo ir kitoms pramonės šakoms.</p>
            <p>Mūsų tikslas — padėti klientams greitai rasti tinkamiausius techninius sprendimus, užtikrinti patikimą tiekimą ir profesionalų techninį aptarnavimą kiekviename projekto etape.</p>
          </article>

          <article className="contactBox" id="contacts">
            <img src={logoSrc} alt="Miringa Solutions" className="watermarkLogo" />
            <div className="contactContent">
              <p className="sectionLabel">Kontaktai</p>
              <h2>Klauskite mūsų <span>ekspertų</span></h2>
              <div className="contactList">
                <p><Factory size={22} /><span><strong>Įmonės pavadinimas</strong>MB „MIRINGA“</span></p>
                <p><Phone size={22} /><span><strong>Telefonas</strong><a href="tel:+37064506504">+37064506504</a></span></p>
                <p><Mail size={22} /><span><strong>El. paštas</strong><a href="mailto:info@miringa.net">info@miringa.net</a></span></p>
                <p><MapPin size={22} /><span><strong>Adresas</strong>Sudervės g. 14G, Avižieniai LT-14192 Lithuania</span></p>
              </div>
            </div>

            <form className="inquiryForm" onSubmit={submitInquiry}>
              <input name="company" placeholder="Vardas / įmonė" />
              <input name="email" type="email" placeholder="El. paštas" />
              <textarea name="message" placeholder="Ko ieškote? Gamintojas, kodas, kiekis, terminas..." />
              <button type="submit">Siųsti užklausą</button>
            </form>
          </article>
        </div>
      </section>

      <footer className="footer">
        <div className="container footerGrid">
          <div className="footerBrand">
            <img src={logoSrc} alt="Miringa Solutions logotipas" />
            <div>
              <strong>MIRINGA</strong>
              <small>SOLUTIONS</small>
              <p>MB „MIRINGA“</p>
            </div>
          </div>
          <p className="footerContact">+37064506504 · info@miringa.net · Sudervės g. 14G, Avižieniai LT-14192 Lithuania</p>
          <p className="copyright">© {new Date().getFullYear()} MB „MIRINGA“. Visos teisės saugomos.</p>
        </div>
      </footer>
    </main>
  );
}

export default App;
