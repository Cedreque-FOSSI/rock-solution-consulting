import { motion } from 'framer-motion';
import { 
  FileText, 
  ClipboardCheck, 
  GraduationCap, 
  Languages, 
  PlaneTakeoff, 
  Briefcase, 
  Landmark,
  ArrowRight
} from 'lucide-react';

const services = [
  {
    icon: <FileText />,
    title: "Accompagnement complet",
    desc: "Suivi personnalisé pour toutes les étapes de votre projet d'immigration."
  },
  {
    icon: <ClipboardCheck />,
    title: "Montage de dossiers",
    desc: "Vérification rigoureuse et montage professionnel de vos documents."
  },
  {
    icon: <GraduationCap />,
    title: "Formation TCF / TEF",
    desc: "Préparation intensive en présentiel pour réussir vos tests de langue."
  },
  {
    icon: <Languages />,
    title: "Cours de langues",
    desc: "Perfectionnement en anglais et français adapté à votre destination."
  },
  {
    icon: <Landmark />,
    title: "Assistance Passeport",
    desc: "Aide rapide pour l'obtention et le renouvellement de votre passeport."
  },
  {
    icon: <PlaneTakeoff />,
    title: "Obtention du Visa",
    desc: "Suivi stratégique jusqu'à la délivrance finale de votre visa."
  },
  {
    icon: <Briefcase />,
    title: "Coaching professionnel",
    desc: "Orientation et préparation pour votre future carrière à l'étranger."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              💼 Nos <span className="text-primary-600">Services</span>
            </h2>
            <p className="text-xl text-slate-600">
              Une gamme complète de solutions pour garantir le succès de votre départ.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 group transition-all"
            >
              <div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                {service.desc}
              </p>
              <div className="flex items-center gap-2 text-primary-600 font-bold group-hover:gap-4 transition-all cursor-pointer">
                En savoir plus <ArrowRight size={18} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
