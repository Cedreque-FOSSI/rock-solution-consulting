import { motion } from 'framer-motion';
import { CheckCircle2, MessageSquare, Phone, Mail } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary-600">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary-700 via-primary-600 to-blue-800" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto glass-dark p-12 lg:p-20 rounded-[3rem] text-center text-white border-white/10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-6xl font-bold mb-8">
              🎯 Ne laissez plus votre rêve attendre
            </h2>
            <p className="text-xl text-primary-100 mb-12 max-w-2xl mx-auto">
              Chaque jour compte. Commencez dès maintenant votre projet d’immigration avec des experts. Places limitées pour les accompagnements personnalisés.
            </p>
            
            <div className="grid sm:grid-cols-3 gap-4">
              <motion.a
                whileHover={{ y: -5 }}
                href="https://wa.me/237658723096"
                className="bg-success-600 hover:bg-success-700 text-white p-6 rounded-2xl font-bold flex flex-col items-center gap-2 transition-all"
              >
                <MessageSquare />
                WhatsApp
                <span className="text-[10px] opacity-70 font-normal">Réponse &lt; 5 min</span>
              </motion.a>
              <motion.a
                whileHover={{ y: -5 }}
                href="tel:658723096"
                className="bg-white text-slate-900 p-6 rounded-2xl font-bold flex flex-col items-center gap-2 transition-all"
              >
                <Phone />
                Appeler
                <span className="text-[10px] opacity-70 font-normal">658 72 30 96</span>
              </motion.a>
              <motion.a
                whileHover={{ y: -5 }}
                href="#contact"
                className="bg-primary-500 hover:bg-primary-400 text-white p-6 rounded-2xl font-bold flex flex-col items-center gap-2 transition-all"
              >
                <Mail />
                Consultation
                <span className="text-[10px] opacity-70 font-normal">C'est gratuit</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
