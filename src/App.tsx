/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  GraduationCap, 
  Award, 
  BookOpen, 
  Send, 
  CheckCircle2, 
  Users, 
  Star,
  Quote,
  ChevronRight,
  Target
} from "lucide-react";
import React from "react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const testimonials = [
    {
      name: "Sabina R.",
      role: "IELTS Student",
      text: "Gulhayo opa darslarni juda qiziqarli o'tadilar. 3 oy ichida darajamni B1 dan B2 ga ko'tardim.",
      rating: 5
    },
    {
      name: "Jasur M.",
      role: "General English",
      text: "Metodika juda tushunarli. Grammar va Speaking bo'yicha ancha o'sish bo'ldi. Webster diplomi ishonch beradi.",
      rating: 5
    },
    {
      name: "Dinora K.",
      role: "CEFR Candidate",
      text: "C1 imtihoniga tayyorlanishda Gulhayo opa eng yaxshi yo'l ko'rsatuvchi bo'ldilar. Rahmat!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen selection:bg-brand-secondary selection:text-brand-primary">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-brand-cream/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">
              G
            </div>
            <span className="font-serif text-xl font-bold tracking-tight text-brand-primary">
              Gulhayos Academmy
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <a href="#about" className="hover:text-brand-primary transition-colors">Biz haqimizda</a>
            <a href="#credentials" className="hover:text-brand-primary transition-colors">Malaka</a>
            <a href="#testimonials" className="hover:text-brand-primary transition-colors">Fikrlar</a>
            <a 
              href="https://t.me/Gulhayos_Academmy" 
              target="_blank" 
              className="bg-brand-primary text-white px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-brand-primary/20 transition-all flex items-center gap-2"
            >
              Bog'lanish <Send size={18} />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 bg-brand-secondary/20 text-brand-primary rounded-full font-semibold text-sm">
              <Star size={16} fill="currentColor" />
              Professional Ingliz Tili Ta'limi
            </motion.div>
            
            <motion.h1 
              variants={fadeIn}
              className="text-5xl md:text-7xl font-serif leading-[1.1] text-brand-primary"
            >
              Gulhayo Sodiqjonova bilan <span className="italic">Mukammallikka</span> Erishing
            </motion.h1>
            
            <motion.p 
              variants={fadeIn}
              className="text-lg text-slate-600 max-w-lg leading-relaxed"
            >
              Xalqaro standartlar asosida ingliz tilini o'rganing. Webster universiteti bitiruvchisi va C1 darajali mutaxassisdan sifatli darslar.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
              <a 
                href="https://t.me/Gulhayos_Academmy" 
                className="px-8 py-4 bg-brand-primary text-white rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center gap-3 shadow-xl shadow-brand-primary/20"
              >
                Kursga yozilish <ChevronRight size={20} />
              </a>
              <div className="flex -space-x-3 items-center px-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-cream bg-slate-200 overflow-hidden">
                    <img 
                      src={`https://picsum.photos/seed/student${i}/100/100`} 
                      alt="Student" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
                <div className="pl-6 text-sm font-medium text-slate-500">
                  <span className="text-brand-primary font-bold">500+</span> muvaffaqiyatli o'quvchilar
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative z-10 border-8 border-white">
              <img 
                src="https://picsum.photos/seed/teacher/800/1000" 
                alt="Gulhayo Sodiqjonova" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-secondary rounded-full -z-0 blur-3xl opacity-30" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-primary rounded-full -z-0 blur-2xl opacity-20" />
            
            {/* Trust Badges */}
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute top-12 -right-8 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-slate-100"
            >
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                <Award size={24} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">Daraja</p>
                <p className="font-bold text-brand-primary">CEFR C1 Certified</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Badges */}
      <section id="credentials" className="py-20 bg-brand-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-secondary rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <motion.div 
              whileInView={{ y: 0, opacity: 1 }}
              initial={{ y: 30, opacity: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-brand-secondary">
                <GraduationCap size={32} />
              </div>
              <h3 className="text-2xl font-serif">Webster Graduate</h3>
              <p className="text-slate-300">International Webster University xalqaro diplomiga ega mutaxassis.</p>
            </motion.div>

            <motion.div 
              whileInView={{ y: 0, opacity: 1 }}
              initial={{ y: 30, opacity: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-brand-secondary">
                <BookOpen size={32} />
              </div>
              <h3 className="text-2xl font-serif">TEFL Holder</h3>
              <p className="text-slate-300">Chet tilini o'qitish bo'yicha xalqaro metodik sertifikat sohibasi.</p>
            </motion.div>

            <motion.div 
              whileInView={{ y: 0, opacity: 1 }}
              initial={{ y: 30, opacity: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-brand-secondary">
                <Target size={32} />
              </div>
              <h3 className="text-2xl font-serif">Natijaga Yo'naltirilgan</h3>
              <p className="text-slate-300">Har bir o'quvchi uchun individual yondashuv va maxsus reja.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2 order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-square">
                  <img src="https://picsum.photos/seed/edu1/400/400" alt="Education" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="bg-brand-secondary p-8 rounded-3xl text-brand-primary">
                  <p className="text-4xl font-bold">5+</p>
                  <p className="font-medium">Yillik tajriba</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-brand-primary p-8 rounded-3xl text-white">
                  <p className="text-4xl font-bold">100%</p>
                  <p className="font-medium text-slate-300">Sertifikat kafolati</p>
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-square">
                  <img src="https://picsum.photos/seed/edu2/400/400" alt="Lesson" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 space-y-8 order-1 md:order-2">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl text-brand-primary leading-tight">
                Men haqimda va o'qitish <span className="italic">falsafam</span>
              </h2>
              <div className="h-1.5 w-20 bg-brand-secondary rounded-full" />
            </div>
            
            <p className="text-lg text-slate-600 leading-relaxed">
              Salom! Men Gulhayo Sodiqjonova, ingliz tili mutaxassisiman. Mening maqsadim o'quvchilarga nafaqat tili o'rgatish, balki ularni erkin muloqot qilishga va xalqaro muhitda o'zlarini ishonchli his qilishlariga yordam berishdir.
            </p>
            
            <div className="space-y-4">
              {[
                "Zamonaviy interaktiv metodika",
                "Har bir darsda Speaking amaliyoti",
                "Xalqaro imtihonlarga (IELTS/CEFR) tayyorlov",
                "Eksklyuziv o'quv materiallari"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={14} />
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl text-brand-primary">O'quvchilarimizdan <span className="italic">Minnatdorchilik</span></h2>
            <p className="text-slate-500 text-lg">Haqiqiy natijalar, haqiqiy o'zgarishlar</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 rounded-[2rem] bg-brand-cream border border-slate-100 relative group"
              >
                <Quote className="absolute top-6 right-8 text-brand-secondary/40 group-hover:text-brand-secondary transition-colors" size={40} />
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} size={16} fill="#facc15" className="text-brand-secondary" />
                  ))}
                </div>
                <p className="text-slate-600 italic mb-8 relative z-10">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt={t.name} referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-primary">{t.name}</h4>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-brand-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden text-white shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-secondary rounded-full -mr-32 -mt-32 blur-[80px] opacity-20" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full -ml-32 -mb-32 blur-[80px] opacity-10" />
          
          <div className="relative z-10 space-y-8">
            <h2 className="text-5xl md:text-6xl font-serif">Muvaffaqiyatli kelajagingizni <br /> <span className="text-brand-secondary">bugun</span> boshlang!</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Bepul konsultatsiya va darajangizni aniqlash uchun menga xabar qoldiring. Birgalikda eng yuqori natijalarga erishamiz.
            </p>
            <div className="pt-4">
              <a 
                href="https://t.me/Gulhayos_Academmy" 
                target="_blank"
                className="bg-brand-secondary text-brand-primary px-12 py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:shadow-brand-secondary/30 transition-all inline-flex items-center gap-3"
              >
                Telegram orqali yozish <Send size={24} />
              </a>
            </div>
            <p className="text-slate-400 text-sm font-medium">@Gulhayos_Academmy bilan bir qadam oldinda bo'ling</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white font-bold">
              G
            </div>
            <span className="font-serif font-bold text-brand-primary">Gulhayos Academmy</span>
          </div>
          
          <div className="text-slate-400 text-sm">
            © 2026 Gulhayo Sodiqjonova. Barcha huquqlar himoyalangan.
          </div>
          
          <div className="flex gap-6">
            <a href="https://t.me/Gulhayos_Academmy" target="_blank" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-brand-primary hover:text-white transition-all shadow-sm">
              <Send size={18} />
            </a>
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-brand-primary hover:text-white transition-all shadow-sm">
              <Users size={18} />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
