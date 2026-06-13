import { motion } from 'framer-motion';
import { CheckCircle2, Star, ShieldCheck, Zap } from 'lucide-react';

export default function Solution() {
  return (
    <section className="py-24 bg-primary-950 text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary-500 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
                ✅ Avec <span className="text-primary-400">ROCK SOLUTION CONSULTING</span>, vous êtes entre de bonnes mains
              </h2>
              <p className="text-xl text-primary-100/80 mb-10 leading-relaxed">
                Nous vous accompagnons de A à Z dans votre projet d’immigration, depuis l’idée jusqu’à l’obtention de votre visa.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary-500/20 p-2 rounded-lg text-primary-400">
                    <Star size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Notre mission est simple</h4>
                    <p className="text-primary-100/60">Transformer votre rêve en réalité, avec une stratégie claire et efficace.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary-500/20 p-2 rounded-lg text-primary-400">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Expertise Certifiée</h4>
                    <p className="text-primary-100/60">Une connaissance approfondie des lois et règlements d'immigration.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <motion.div
              whileHover={{ y: -10 }}
              className="glass-dark p-8 rounded-3xl flex flex-col items-center text-center"
            >
              <div className="text-primary-400 mb-4 font-bold text-4xl">500+</div>
              <div className="text-slate-300 font-medium">Familles Accompagnées</div>
            </motion.div>
            <motion.div
              whileHover={{ y: -10 }}
              className="glass-dark p-8 rounded-3xl flex flex-col items-center text-center mt-8"
            >
              <div className="text-success-400 mb-4 font-bold text-4xl">95%</div>
              <div className="text-slate-300 font-medium">Taux de Satisfaction</div>
            </motion.div>
            <motion.div
              whileHover={{ y: -10 }}
              className="glass-dark p-8 rounded-3xl flex flex-col items-center text-center"
            >
              <div className="text-accent-gold mb-4 font-bold text-4xl">10+</div>
              <div className="text-slate-300 font-medium">Années d'Expérience</div>
            </motion.div>
            <motion.div
              whileHover={{ y: -10 }}
              className="glass-dark p-8 rounded-3xl flex flex-col items-center text-center mt-8"
            >
              <div className="text-primary-300 mb-4 font-bold text-4xl">24/7</div>
              <div className="text-slate-300 font-medium">Support Client Pro</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
