import React from "react";
import { motion } from "framer-motion";

export default function Invitation() {
  const guests = [
    "Морозов Игорь","Морозова Наталья","Евлахова Наталья","Поясков Павел","Пояскова Надежда",
    "Широков Евгений","Широкова Лидия","Богданов Дмитрий","Богданова Галина","Богданов Андрей",
    "Богданова Ирина","Гончарук Дмитрий","Гончарук Анна","Савченко Андрей","Савченко Герли",
    "Бублик Андрей","Бублик Ксюша","Кривцова Марина"
  ];

  return (
    <div className="min-h-screen bg-black text-gray-100 antialiased relative scroll-smooth">
      <div className="absolute inset-0 -z-10 bg-cover bg-center blur-sm opacity-30"
           style={{backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80')"}} />
      <section className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
                    className="px-8 py-6 border-2 border-purple-500/50 rounded-2xl shadow-[0_0_20px_rgba(168,85,247,0.6)]">
          <h1 className="text-4xl md:text-6xl font-bold tracking-wide uppercase">Дорогие родители!</h1>
          <p className="mt-4 text-xl md:text-2xl max-w-2xl">приглашаем вас на праздник!</p>
        </motion.div>
      </section>
    </div>
  );
}