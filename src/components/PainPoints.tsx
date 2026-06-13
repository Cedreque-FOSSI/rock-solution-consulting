import { motion } from 'framer-motion';
import { AlertCircle, XCircle, Clock, Trash2, Frown } from 'lucide-react';

const problems = [
  { icon: <Clock />, text: "Procédures complexes et mal comprises" },
  { icon: <XCircle />, text: "Refus de visa répétés" },
  { icon: <AlertCircle />, text: "Manque d’accompagnement sérieux" },
  { icon: <Trash2 />, text: "Difficultés avec les tests TCF / TEF" },
  { icon: <Frown />, text: "Mauvaise préparation des dossiers" },
];

export default function PainPoints() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-6">
              ❌ Vous êtes bloqué dans votre <span className="text-red-600">projet d’immigration ?</span>
            </h2>
            <p className="text-xl text-slate-600">
              Beaucoup de personnes abandonnent leur rêve d’aller à l’étranger à cause de plusieurs obstacles majeurs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {problems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-red-50 border border-red-100"
                >
                  <div className="text-red-500 bg-white p-2 rounded-lg shadow-sm">
                    {item.icon}
                  </div>
                  <span className="font-semibold text-slate-800">{item.text}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-slate-900 rounded-[2rem] p-8 text-white flex flex-col justify-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <AlertCircle size={120} />
              </div>
              <h3 className="text-2xl font-bold mb-4 relative z-10">Résultat :</h3>
              <p className="text-lg text-slate-300 mb-6 relative z-10 leading-relaxed">
                Du temps perdu, de l’argent gaspillé et beaucoup de frustration. Ne laissez pas ces obstacles briser vos ambitions.
              </p>
              <div className="flex items-center gap-2 text-red-400 font-bold uppercase tracking-wider text-sm">
                <span className="w-8 h-[2px] bg-red-400"></span>
                Il est temps de changer de stratégie
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
