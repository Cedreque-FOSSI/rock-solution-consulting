import { Rocket, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Rocket className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tighter">
                ROCK <span className="text-primary-600">SOLUTION</span>
              </span>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Votre partenaire de confiance pour tous vos projets d'immigration au Cameroun. Expertise, transparence et résultats.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Navigation</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Accueil</a></li>
              <li><a href="#services" className="hover:text-primary-400 transition-colors">Nos Services</a></li>
              <li><a href="#destinations" className="hover:text-primary-400 transition-colors">Destinations</a></li>
              <li><a href="#process" className="hover:text-primary-400 transition-colors">Processus</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Légal</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Mentions Légales</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Conditions Générales</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Cookies</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Bureau</h4>
            <p className="text-slate-400 mb-4">
              Yaoundé, Cameroun<br />
              Centre-Ville, Immeuble X
            </p>
            <p className="text-slate-400">
              Lundi - Vendredi : 8h - 18h<br />
              Samedi : 9h - 13h
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} ROCK SOLUTION CONSULTING. Tous droits réservés. Design by Premium Studio.
        </div>
      </div>
    </footer>
  );
}
