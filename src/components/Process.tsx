import { motion } from 'framer-motion';
import { Phone, FileSearch, GraduationCap, Send, PartyPopper } from 'lucide-react';

const steps = [
  { icon: <Phone />, title: "Consultation initiale", desc: "Analyse de votre profil et de vos objectifs." },
  { icon: <FileSearch />, title: "Préparation dossier", desc: "Collecte et vérification de tous les documents." },
  { icon: <GraduationCap />, title: "Formation", desc: "Préparation aux tests linguistiques si nécessaire." },
  { icon: <Send />, title: "Soumission", desc: "Envoi professionnel de votre candidature." },
  { icon: <PartyPopper />, title: "Obtention du visa", desc: "Félicitations ! Votre départ est prêt." }
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold mb-6"
          >
            🛠️ Comment <span className="text-primary-400">ça marche ?</span>
          </motion.h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Un processus simple, structuré et efficace pour transformer votre rêve en réalité.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-primary-600 to-primary-400 -translate-y-1/2 opacity-20" />
          
          <div className="grid lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 bg-primary-600 rounded-3xl flex items-center justify-center text-white mb-6 shadow-xl shadow-primary-600/20 border-4 border-slate-900 group transition-transform hover:scale-110">
                  {step.icon}
                </div>
                <div className="text-primary-400 font-bold text-sm uppercase tracking-widest mb-2">Étape {index + 1}</div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
