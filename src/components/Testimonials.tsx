import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Jean M.",
    role: "Étudiant au Canada",
    text: "Après deux refus, j’ai enfin obtenu mon visa pour le Canada grâce à leur accompagnement. L'équipe a su identifier les erreurs de mon dossier précédent.",
    image: "https://i.pravatar.cc/150?u=jean"
  },
  {
    name: "Mireille A.",
    role: "Résidente en Italie",
    text: "Leur formation TCF m’a permis d’atteindre le niveau nécessaire rapidement. Le suivi est impeccable du premier rendez-vous jusqu'au départ.",
    image: "https://i.pravatar.cc/150?u=mireille"
  },
  {
    name: "Patrick N.",
    role: "Professionnel au Luxembourg",
    text: "Une équipe sérieuse, disponible et professionnelle du début à la fin. Ils connaissent parfaitement les procédures complexes du Luxembourg.",
    image: "https://i.pravatar.cc/150?u=patrick"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6"
          >
            💬 Ils nous ont fait <span className="text-primary-600">confiance</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100 flex flex-col h-full"
            >
              <div className="text-primary-600 mb-6 opacity-20">
                <Quote size={40} fill="currentColor" />
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-accent-gold text-accent-gold" />
                ))}
              </div>
              <p className="text-slate-600 italic mb-8 flex-grow leading-relaxed">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-sm text-primary-600 font-medium">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
