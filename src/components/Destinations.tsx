import { motion } from 'framer-motion';

const destinations = [
  { 
    name: "Canada", 
    flag: "🇨🇦", 
    image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Opportunités de travail et études."
  },
  { 
    name: "Italie", 
    flag: "🇮🇹", 
    image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Programmes universitaires et visas travail."
  },
  { 
    name: "Luxembourg", 
    flag: "🇱🇺", 
    image: "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Destination prestigieuse en Europe."
  },
  { 
    name: "Monde Entier", 
    flag: "🌍", 
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    desc: "Autres destinations selon votre profil."
  }
];

export default function Destinations() {
  return (
    <section id="destinations" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              🌎 Nos principales <span className="text-primary-600">destinations</span>
            </h2>
            <p className="text-xl text-slate-600">
              Nous vous accompagnons vers plusieurs pays offrant des opportunités réelles et durables.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-primary-50 px-6 py-3 rounded-2xl border border-primary-100 text-primary-700 font-bold"
          >
            Chaque projet est unique
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="relative group h-[400px] rounded-[2rem] overflow-hidden cursor-pointer shadow-2xl"
            >
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="text-4xl mb-4 transform transition-transform group-hover:scale-125 origin-left">
                  {dest.flag}
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">{dest.name}</h3>
                <p className="text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {dest.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
