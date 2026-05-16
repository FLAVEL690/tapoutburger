import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, MapPin, Phone, Clock, Utensils, Flame, ChefHat, Zap, 
  ChevronRight, Star, Facebook, Instagram, Send
} from 'lucide-react';

const MENU_CATEGORIES = ['Burgers', 'Grillades', 'Street Food', 'Boissons', 'Desserts'];

const MENU_ITEMS = [
  { id: 1, category: 'Burgers', name: 'Le Tapout Signature', price: '4 500 FCFA', desc: 'Double steak haché, double cheddar, bacon croustillant, oignons caramélisés, sauce secrète.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop' },
  { id: 2, category: 'Burgers', name: 'Chicken Crunch', price: '3 500 FCFA', desc: 'Poulet pané ultra crispy, salade, tomate, sauce mayonnaise maison.', image: 'https://images.unsplash.com/photo-1615719413546-198b25453f85?q=80&w=800&auto=format&fit=crop' },
  { id: 3, category: 'Grillades', name: 'Travers de Porc BBQ', price: '6 000 FCFA', desc: 'Travers de porc marinés et grillés à la perfection, frites maison.', image: 'https://images.unsplash.com/photo-1544025162-811114215ce8?q=80&w=800&auto=format&fit=crop' },
  { id: 4, category: 'Street Food', name: 'Loaded Fries', price: '2 500 FCFA', desc: 'Frites croustillantes nappées de fromage fondu, morceaux de bacon et jalapeños.', image: 'https://images.unsplash.com/photo-1518013431119-2d4d8660c267?q=80&w=800&auto=format&fit=crop' },
  { id: 5, category: 'Boissons', name: 'Milkshake Vanille', price: '2 000 FCFA', desc: 'Glace vanille, lait, crème fouettée généreuse.', image: 'https://images.unsplash.com/photo-1572490122747-3968b75bb8ef?q=80&w=800&auto=format&fit=crop' },
  { id: 6, category: 'Desserts', name: 'Brownie Gourmand', price: '1 500 FCFA', desc: 'Brownie chocolat fondant, coeur coulant.', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800&auto=format&fit=crop' },
];

const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1594212691516-74fc21943806?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=600&auto=format&fit=crop',
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(MENU_CATEGORIES[0]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden text-brand-dark">
      {/* HEADER / NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-red text-white flex items-center justify-center rounded-lg font-display font-black text-3xl tracking-tighter shadow-md">T</div>
              <span className="font-display font-black text-2xl tracking-tight text-neutral-900 uppercase">
                Tapout<span className="text-brand-orange">Burger</span>
              </span>
            </div>
            
            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8 font-medium">
              <a href="#accueil" className="hover:text-brand-red transition-colors">Accueil</a>
              <a href="#menu" className="hover:text-brand-red transition-colors">Notre Menu</a>
              <a href="#galerie" className="hover:text-brand-red transition-colors">Galerie</a>
              <a href="#propos" className="hover:text-brand-red transition-colors">À Propos</a>
              <a href="#traiteur" className="hover:text-brand-red transition-colors">Traiteur</a>
              <a href="#contact" className="bg-brand-red text-white px-6 py-2.5 rounded-full hover:bg-neutral-900 transition-colors shadow-sm font-semibold">
                Nous Trouver
              </a>
            </nav>

            {/* Mobile Nav Toggle */}
            <button className="md:hidden p-2 text-neutral-600" onClick={toggleMenu}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-white border-t overflow-hidden"
            >
              <div className="flex flex-col px-4 py-6 gap-4 font-medium text-lg">
                <a href="#accueil" onClick={toggleMenu} className="hover:text-brand-red">Accueil</a>
                <a href="#menu" onClick={toggleMenu} className="hover:text-brand-red">Notre Menu</a>
                <a href="#galerie" onClick={toggleMenu} className="hover:text-brand-red">Galerie</a>
                <a href="#propos" onClick={toggleMenu} className="hover:text-brand-red">À Propos</a>
                <a href="#traiteur" onClick={toggleMenu} className="hover:text-brand-red">Traiteur</a>
                <a href="#contact" onClick={toggleMenu} className="bg-brand-red text-white px-5 py-3 rounded-xl text-center font-bold mt-2">
                  Nous Trouver
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section id="accueil" className="relative pt-20 min-h-[90vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1547584370-2cc98b8b8dc8?q=80&w=2071&auto=format&fit=crop" 
            alt="Hero Burger background" 
            className="w-full h-full object-cover brightness-[0.35]" 
          />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-medium border border-white/20 mb-6"
          >
            <Star size={16} className="text-brand-yellow fill-brand-yellow" />
            <span>4.9 (1185 avis) la meilleure hospitalité</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter mb-6 leading-none"
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow to-brand-orange">L'Expérience</span>
            Burger Ultime <span className="text-brand-red block md:inline mt-2 md:mt-0">à Yaoundé !</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl font-medium mb-10 max-w-2xl text-neutral-200"
          >
            Des saveurs authentiques, une générosité sans limite. Votre pause gourmande commence ici !
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a href="#menu" className="bg-brand-red hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-transform hover:scale-105">
              Découvrir Notre Menu <ChevronRight size={20} />
            </a>
            <a href="#contact" className="bg-white text-neutral-900 hover:bg-neutral-100 px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-transform hover:scale-105">
              Nous Trouver <MapPin size={20} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* HIGHLIGHTS / POINTS FORTS */}
      <section className="py-12 bg-brand-yellow text-neutral-900 relative z-20 -mt-8 rounded-t-[2.5rem] md:rounded-t-[4rem] max-w-7xl mx-auto shadow-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-6 md:px-12 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm text-brand-red">
              <Utensils size={32} />
            </div>
            <h3 className="font-bold text-lg mb-1">Burgers Signature</h3>
            <p className="text-sm font-medium opacity-80">Généreux & faits maison</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm text-brand-orange">
              <Flame size={32} />
            </div>
            <h3 className="font-bold text-lg mb-1">Grillades</h3>
            <p className="text-sm font-medium opacity-80">Cuisson au feu de bois</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm text-neutral-900">
              <ChefHat size={32} />
            </div>
            <h3 className="font-bold text-lg mb-1">Service Traiteur</h3>
            <p className="text-sm font-medium opacity-80">Pour vos événements</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm text-blue-600">
              <Zap size={32} />
            </div>
            <h3 className="font-bold text-lg mb-1">Ambiance Fun</h3>
            <p className="text-sm font-medium opacity-80">& Service rapide</p>
          </div>
        </div>
      </section>

      {/* NOTRE MENU */}
      <section id="menu" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight mb-4">
            Notre <span className="text-brand-red">Menu</span>
          </h2>
          <p className="text-neutral-500 text-lg max-w-2xl mx-auto">
            Découvrez notre sélection de plats généreux, préparés avec des ingrédients frais et une passion dévorante.
          </p>
        </div>

        {/* Menu Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {MENU_CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm md:text-base transition-all ${
                activeTab === category 
                  ? 'bg-neutral-900 text-white shadow-md' 
                  : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {MENU_ITEMS.filter(item => item.category === activeTab).map((item) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-neutral-100 group"
              >
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full font-bold text-brand-red text-sm shadow-sm">
                    {item.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-2xl mb-2">{item.name}</h3>
                  <p className="text-neutral-600 mb-4 line-clamp-2">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* GALERIE PHOTO */}
      <section id="galerie" className="bg-neutral-900 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight mb-4 text-white">
                Ouvrez <span className="text-brand-orange">l'Appétit</span>
              </h2>
              <p className="text-neutral-400 text-lg max-w-xl">
                Un aperçu de notre ambiance conviviale et de nos portions généreuses qui font notre réputation.
              </p>
            </div>
            <a href="#contact" className="mt-6 md:mt-0 text-brand-yellow font-bold flex items-center gap-1 hover:underline">
              Suivez-nous sur Instagram <ChevronRight size={20} />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
            {GALLERY_IMAGES.map((src, i) => (
              <div key={i} className="aspect-square bg-neutral-800 rounded-xl md:rounded-3xl overflow-hidden">
                <img src={src} alt={`Galerie ${i+1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* À PROPOS */}
      <section id="propos" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-yellow rounded-full -z-10"></div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-red rounded-full -z-10 opacity-20"></div>
            <img 
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000&auto=format&fit=crop" 
              alt="L'équipe Tapout Burger" 
              className="rounded-3xl shadow-2xl relative z-0" 
            />
          </div>
          <div>
            <h2 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight mb-6">
              L'Histoire de <span className="text-brand-red">Tapout Burger</span>
            </h2>
            <div className="space-y-6 text-lg text-neutral-600">
              <p>
                Né de la passion pour la vraie street food de qualité, <strong>Tapout Burger</strong> a été fondé 
                avec une mission simple : redéfinir l'expérience du burger à Yaoundé.
              </p>
              <p>
                Nous croyons en la fraîcheur de nos ingrédients, à la générosité de nos portions et à une 
                hospitalité qui vous donne toujours envie de revenir. Chez nous, l'ambiance est urbaine, 
                décontractée, et le plaisir gustatif est garanti.
              </p>
              <div className="p-6 bg-orange-50 rounded-2xl border border-orange-100 flex gap-4 mt-8">
                <Star size={32} className="text-brand-orange shrink-0" />
                <p className="font-medium text-brand-orange-800">
                  Notre engagement : des viandes de première qualité, un service réactif et le sourire à chaque commande.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE TRAITEUR */}
      <section id="traiteur" className="relative py-24 bg-brand-red text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="flex items-center gap-3 text-brand-yellow mb-4 font-bold uppercase tracking-wider">
                <ChefHat size={24} /> Service Événementiel
              </div>
              <h2 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight mb-6">
                Tapout pour vos <span className="text-brand-yellow">Événements</span>
              </h2>
              <p className="text-xl mb-8 text-neutral-100">
                Anniversaires, réunions d'entreprise, grandes fêtes... Offrez à vos invités une expérience street food premium et inoubliable avec notre service traiteur sur mesure.
              </p>
              <ul className="space-y-4 font-medium text-lg mb-10">
                <li className="flex items-center gap-3"><ChevronRight className="text-brand-yellow" /> Menus personnalisés</li>
                <li className="flex items-center gap-3"><ChevronRight className="text-brand-yellow" /> Buffet ou service à table</li>
                <li className="flex items-center gap-3"><ChevronRight className="text-brand-yellow" /> Capacité adaptée à vos besoins</li>
              </ul>
            </div>
            
            {/* Formulaire Devis */}
            <div className="bg-white text-neutral-900 p-8 rounded-3xl shadow-xl">
              <h3 className="font-display font-bold text-2xl mb-6">Demander un devis gratuit</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium mb-1">Nom / Entreprise</label>
                  <input type="text" className="w-full bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-brand-red text-sm" placeholder="Votre nom" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Téléphone</label>
                    <input type="tel" className="w-full bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-brand-red text-sm" placeholder="+237 ..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Date prévue</label>
                    <input type="date" className="w-full bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-brand-red text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Détails de l'événement</label>
                  <textarea rows={3} className="w-full bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-brand-red text-sm" placeholder="Nombre de personnes, type d'événement..."></textarea>
                </div>
                <button type="submit" className="w-full bg-brand-red hover:bg-red-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors">
                  Envoyer la demande <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & ACCÈS / FOOTER */}
      <footer id="contact" className="bg-neutral-950 text-neutral-400 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 relative">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-brand-red text-white flex items-center justify-center rounded-lg font-display font-black text-xl">T</div>
                <span className="font-display font-black text-2xl tracking-tight text-white uppercase">
                  Tapout<span className="text-brand-orange">Burger</span>
                </span>
              </div>
              <p className="mb-6 text-sm">L'expérience burger ultime à Yaoundé. Des recettes signatures, des ingrédients frais, une ambiance inoubliable.</p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center hover:bg-brand-red hover:text-white transition-colors text-white">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center hover:bg-brand-red hover:text-white transition-colors text-white">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-display font-bold text-white text-xl mb-6">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="text-brand-red shrink-0 mt-1" size={20} />
                  <span>Biyem-Assi Lac,<br />Yaoundé, Cameroun</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-brand-red shrink-0" size={20} />
                  <div className="flex flex-col">
                    <a href="tel:+237698210000" className="hover:text-white transition-colors">+237 6 98 21 00 00</a>
                    <a href="tel:+237233374514" className="hover:text-white transition-colors">+237 233 374 514</a>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-white text-xl mb-6">Horaires</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Clock className="text-brand-red shrink-0 mt-1" size={20} />
                  <div>
                    <p className="text-white font-medium">Mardi - Samedi</p>
                    <p>08h00 - 22h00</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="text-neutral-600 shrink-0 mt-1" size={20} />
                  <div>
                    <p className="text-neutral-500 font-medium">Lundi & Dimanche</p>
                    <p className="text-brand-red text-sm font-semibold uppercase mt-1">Fermé</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* MAP IFRAME PLACEHOLDER */}
            <div className="h-48 md:h-full min-h-[200px] bg-neutral-800 rounded-2xl overflow-hidden border border-neutral-800 group relative">
               <iframe 
                src="https://maps.google.com/maps?q=Biyem-Assi+Lac,+Yaound%C3%A9,+Cameroun&t=&z=14&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              ></iframe>
            </div>
          </div>
          
          <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>&copy; {new Date().getFullYear()} Tapout Burger. Tous droits réservés.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
              <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
