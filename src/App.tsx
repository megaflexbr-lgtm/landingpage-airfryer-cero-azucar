import React, { useEffect, useMemo, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  Clock,
  Flame,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Utensils,
  Volume2,
  X,
} from 'lucide-react';
import {
  APP_PREVIEW_TABS,
  BENEFITS,
  FAQ_ITEMS,
  LANDING_CONFIG,
  RECIPES,
  RecipePreview,
  TESTIMONIALS,
} from './data/landingContent';

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function App() {
  const [recipeFilter, setRecipeFilter] = useState<'todas' | 'salada' | 'postre'>('todas');
  const [selectedRecipe, setSelectedRecipe] = useState<RecipePreview | null>(null);
  const [vslPlaying, setVslPlaying] = useState(false);
  const [vslStep, setVslStep] = useState(0);
  const [activeAppTab, setActiveAppTab] = useState<string>(APP_PREVIEW_TABS[0].id);
  const [timerSeconds, setTimerSeconds] = useState(APP_PREVIEW_TABS[0].sampleMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [checkoutNoticeOpen, setCheckoutNoticeOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const currentTab = useMemo(
    () => APP_PREVIEW_TABS.find((tab) => tab.id === activeAppTab) ?? APP_PREVIEW_TABS[0],
    [activeAppTab]
  );

  const filteredRecipes = useMemo(() => {
    if (recipeFilter === 'todas') return RECIPES;
    return RECIPES.filter((r) => r.category === recipeFilter);
  }, [recipeFilter]);

  useEffect(() => {
    const sections = document.querySelectorAll('.fade-in-section');
    if (!('IntersectionObserver' in window)) {
      sections.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const handleTabSelect = (tabId: string) => {
    const found = APP_PREVIEW_TABS.find((t) => t.id === tabId);
    setActiveAppTab(tabId);
    setTimerRunning(false);
    if (found) {
      setTimerSeconds(found.sampleMinutes * 60);
    }
  };

  const formatTimer = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleCheckoutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      !LANDING_CONFIG.CAKTO_CHECKOUT_URL ||
      LANDING_CONFIG.CAKTO_CHECKOUT_URL === '#CHECKOUT_CAKTO'
    ) {
      e.preventDefault();
      setCheckoutNoticeOpen(true);
    }
  };

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const vslWalkthroughSteps = [
    {
      title: '1. Por qué las dietas frías cansan rápido',
      body: 'Comer solo pechuga seca y hojas verdes hace que cualquiera abandone en dos semanas. En casa necesitamos sabor real, textura crujiente y platos que den gusto.',
    },
    {
      title: '2. El secreto de la Airfryer sin harinas ni azúcar',
      body: 'Al quitar el azúcar añadido y los almidones refinados, evitas los picos bruscos después de comer mientras el aire caliente dora tus alimentos en menos de 15 minutos.',
    },
    {
      title: '3. Abre la App, elige tu receta y activa el reloj',
      body: 'Con 250 opciones entre almuerzos, cenas y postres dulces, siempre sabes qué preparar hoy con lo que ya compraste en el súper.',
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F3EA] text-[#262A27] flex flex-col">
        {/* TOP BAR CONTRACT: 3 ZONES (Wordmark, 4 links, 1 CTA) */}
        <header className="w-full border-b border-[#E7E2D8] bg-[#FFFFFF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-8">
            <a
              href="#inicio"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#174D3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174D3A] rounded"
            >
              Airfryer Cero Azúcar
            </a>

            <nav
              aria-label="Navegación principal"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-[#575B57]"
            >
              <a
                href="#como-funciona"
                className="hover:text-[#174D3A] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Cómo funciona
              </a>
              <a
                href="#recetas"
                className="hover:text-[#174D3A] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Recetas
              </a>
              <a
                href="#testimonios"
                className="hover:text-[#174D3A] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Experiencias
              </a>
              <a
                href="#preguntas"
                className="hover:text-[#174D3A] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Preguntas
              </a>
            </nav>

            <div className="shrink-0">
              <a
                href="#oferta"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#174D3A] hover:bg-[#113B2C] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D3A]"
              >
                Ver acceso
              </a>
            </div>
          </div>
        </header>

        <main id="inicio" className="flex-1">
          {/* HERO + MINI-VSL */}
          <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-16 md:pt-14 md:pb-20 text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: REVEAL_EASE }}
            >
              <p className="text-xs sm:text-sm font-semibold text-[#174D3A] tracking-wide mb-4">
                App interactiva para casa · 250 recetas saladas y postres sin azúcar
              </p>

              <h1
                className="font-display font-extrabold text-[#262A27] leading-[1.1] tracking-tight mx-auto max-w-3xl mb-5"
                style={{
                  fontSize: 'clamp(2.15rem, 4.4vw, 3.55rem)',
                  textWrap: 'balance',
                }}
              >
                Volver a disfrutar la mesa sin miedo:{' '}
                <span className="text-[#174D3A]">250 recetas rápidas</span> en tu Airfryer
              </h1>

              <p className="text-base sm:text-lg text-[#575B57] max-w-2xl mx-auto leading-relaxed mb-9">
                Platos principales jugosos y postres dulces sin azúcar añadida ni harinas que disparen tu glucosa, pensados para cocinar en menos de 15 minutos con ingredientes simples de casa.
              </p>
            </motion.div>

            {/* ESPACIO RESPONSIVO PARA VIDEO / MINI-VSL */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: REVEAL_EASE }}
              className="max-w-3xl mx-auto relative"
            >
              <div aria-hidden="true" className="hidden sm:block absolute -top-5 -right-5 w-28 h-28 rounded-full bg-[#F5E4CE]" />
              <div aria-hidden="true" className="hidden sm:block absolute bottom-16 -left-5 w-24 h-24 rounded-3xl bg-[#E3EFE8]" />

              <div className="relative bg-[#FFFFFF] p-2 sm:p-3 rounded-3xl border border-[#E7E2D8] shadow-[0_14px_40px_-18px_rgba(23,77,58,0.14)]">
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#262A27]">
                  {LANDING_CONFIG.VSL_EMBED_URL ? (
                    <iframe
                      src={LANDING_CONFIG.VSL_EMBED_URL}
                      title="Video explicativo Airfryer Cero Azúcar"
                      className="absolute inset-0 w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : !vslPlaying ? (
                    <>
                      {!failedImages.vslPoster ? (
                        <img
                          src={LANDING_CONFIG.IMAGES.vslPoster}
                          alt="Cocina luminosa en casa con freidora de aire, salmón fresco, aguacate y frutos rojos"
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed('vslPoster')}
                          className="w-full h-full object-cover kitchen-motion-loop"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#EFEBE3] via-[#F7F3EA] to-[#E7E2D8] flex items-center justify-center">
                          <Utensils className="w-12 h-12 text-[#174D3A]/50" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A2420]/80 via-[#1A2420]/30 to-[#1A2420]/15 flex flex-col items-center justify-center p-6 text-white">
                        <button
                          type="button"
                          onClick={() => setVslPlaying(true)}
                          aria-label="Reproducir presentación rápida de 3 minutos"
                          className="group w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#174D3A] hover:bg-[#113B2C] text-white flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
                        >
                          <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
                        </button>
                        <p className="mt-4 font-semibold text-base sm:text-lg text-white">
                          Mira cómo funciona en 3 minutos
                        </p>
                        <p className="mt-1 text-xs sm:text-sm text-[#F7F3EA]/90">
                          Cocina real en casa, sin azúcar añadida ni comidas aburridas
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full bg-[#1F2A25] text-[#F7F3EA] flex flex-col justify-between p-6 sm:p-8 text-left">
                      <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                        <span className="text-xs font-medium text-[#F5E4CE]">
                          Resumen guiado · Espacios listos para tu video VSL
                        </span>
                        <button
                          type="button"
                          onClick={() => setVslPlaying(false)}
                          className="inline-flex items-center gap-1 text-xs text-[#F7F3EA]/80 hover:text-white cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                          Cerrar
                        </button>
                      </div>

                      <div className="my-auto py-3">
                        <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-2">
                          {vslWalkthroughSteps[vslStep].title}
                        </h2>
                        <p className="text-sm sm:text-base text-[#F7F3EA]/85 leading-relaxed max-w-xl">
                          {vslWalkthroughSteps[vslStep].body}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4 pt-3 border-t border-white/10">
                        <div className="flex items-center gap-2">
                          {vslWalkthroughSteps.map((step, index) => (
                            <button
                              key={step.title}
                              type="button"
                              onClick={() => setVslStep(index)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                                vslStep === index
                                  ? 'bg-[#174D3A] text-white'
                                  : 'bg-white/10 text-[#F7F3EA]/75 hover:bg-white/15'
                              }`}
                            >
                              Paso {index + 1}
                            </button>
                          ))}
                        </div>
                        <a
                          href="#oferta"
                          className="text-xs sm:text-sm font-semibold text-[#F5E4CE] underline underline-offset-4 hover:text-white whitespace-nowrap"
                        >
                          Ir a la oferta
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs sm:text-sm text-[#575B57]">
                <Volume2 className="w-4 h-4 text-[#174D3A]" aria-hidden="true" />
                <span>Activa el sonido para ver cómo organizamos tus comidas de toda la semana.</span>
              </div>

              <div className="mt-8 flex flex-col items-center">
                <a
                  href={LANDING_CONFIG.CAKTO_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCheckoutClick}
                  className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 text-base sm:text-lg font-semibold text-white bg-[#174D3A] hover:bg-[#113B2C] rounded-2xl shadow-[0_10px_24px_-8px_rgba(23,77,58,0.4)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D3A]"
                >
                  Quiero cocinar sin picos de glucosa
                </a>
                <p className="mt-3 text-xs sm:text-sm text-[#575B57] tabular-nums">
                  Acceso inmediato en tu celular · Pago único de $9.90 USD · 7 días de garantía
                </p>
              </div>
            </motion.div>
          </section>

          {/* MECANISMO COTIDIANO + COCINA REAL EN CASA */}
          <section id="como-funciona" className="bg-[#FFFFFF] border-y border-[#E7E2D8] py-16 md:py-20 px-4 sm:px-6 fade-in-section">
            <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: REVEAL_EASE }}
                className="md:col-span-6 flex flex-col justify-center"
              >
                <p className="text-xs sm:text-sm font-semibold text-[#174D3A] mb-3">
                  Por qué sí funciona en la vida diaria
                </p>
                <h2
                  className="font-display text-2xl sm:text-3xl md:text-[2.15rem] font-bold text-[#262A27] leading-tight mb-5"
                  style={{ textWrap: 'balance' }}
                >
                  Cuidarte no debería sentirse como un castigo en la mesa
                </h2>
                <p className="text-base text-[#575B57] leading-relaxed mb-4">
                  Muchas personas abandonan sus planes alimenticios porque terminan comiendo platos sin gracia o comprando productos "light" que esconden almidones y terminan alterando su azúcar igual.
                </p>
                <p className="text-base text-[#575B57] leading-relaxed mb-6">
                  Al cocinar recetas <strong className="font-semibold text-[#262A27]">sin azúcar añadida y bajas en carbohidratos simples en tu Airfryer</strong>, cortas de raíz el disparador de los picos después de comer. Disfrutas texturas crujientes y dulces caseros mientras tu cuerpo mantiene su calma natural.
                </p>

                <div className="bg-[#F7F3EA] border border-[#E7E2D8] rounded-2xl p-5">
                  <p className="font-semibold text-sm sm:text-base text-[#174D3A] mb-1">
                    Lo notas desde las primeras comidas en casa
                  </p>
                  <p className="text-sm text-[#575B57] leading-relaxed">
                    Almuerzos más livianos, tardes sin ese cansancio pesado y mucha más tranquilidad al revisar tus controles diarios.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08, ease: REVEAL_EASE }}
                className="md:col-span-6 flex flex-col relative"
              >
                <div aria-hidden="true" className="hidden sm:block absolute -top-4 -right-4 w-24 h-24 rounded-full bg-[#F5E4CE]" />
                <div aria-hidden="true" className="hidden sm:block absolute -bottom-4 -left-4 w-20 h-20 rounded-3xl bg-[#E3EFE8]" />

                <div className="relative flex-1 rounded-3xl overflow-hidden border border-[#E7E2D8] bg-[#F7F3EA] flex flex-col shadow-[0_12px_32px_-18px_rgba(23,77,58,0.14)]">
                  <div className="relative flex-1 min-h-[280px] overflow-hidden">
                    {!failedImages.kitchenWoman ? (
                      <img
                        src={LANDING_CONFIG.IMAGES.kitchenWoman}
                        alt="Mujer sonriendo en su cocina luminosa sirviendo pollo crujiente recién hecho en airfryer"
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed('kitchenWoman')}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#EFEBE3] flex items-center justify-center p-8">
                        <Utensils className="w-10 h-10 text-[#174D3A]/50" />
                      </div>
                    )}
                  </div>
                  <div className="bg-[#F7F3EA] border-t border-[#E7E2D8] px-5 py-3.5 text-xs sm:text-sm text-[#575B57]">
                    Recetas prácticas probadas en cocinas reales, pensadas para compartir en familia.
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* COHERENCIA VISUAL CON LA APP: VISTA PREVIA INTERACTIVA */}
          <section className="max-w-5xl mx-auto py-16 px-4 sm:px-6 fade-in-section">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: REVEAL_EASE }}
              className="bg-[#FFFFFF] border border-[#E7E2D8] rounded-3xl p-6 sm:p-10 grid md:grid-cols-12 gap-8 items-center shadow-[0_12px_30px_-18px_rgba(23,77,58,0.1)]"
            >
              <div className="md:col-span-6">
                <p className="text-xs sm:text-sm font-semibold text-[#174D3A] mb-2">
                  Así se siente la App en tu cocina
                </p>
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold text-[#262A27] leading-tight mb-4"
                  style={{ textWrap: 'balance' }}
                >
                  Clara, ordenada y con temporizador incluido
                </h2>
                <p className="text-sm sm:text-base text-[#575B57] leading-relaxed mb-6">
                  Olvídate de buscar entre decenas de hojas sueltas o PDFs difíciles de leer en el celular. Abres la App, eliges la categoría del momento y cocinas paso a paso con el reloj integrado.
                </p>

                <div
                  role="tablist"
                  aria-label="Categorías dentro de la App"
                  className="inline-flex flex-wrap gap-2"
                >
                  {APP_PREVIEW_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeAppTab === tab.id}
                      onClick={() => handleTabSelect(tab.id)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        activeAppTab === tab.id
                          ? 'bg-[#174D3A] text-white border-[#174D3A]'
                          : 'bg-[#FFFFFF] text-[#262A27] border-[#E7E2D8] hover:border-[#174D3A]/40'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* TARJETA SIMULADA DEL APP CON TEMPORIZADOR REAL */}
              <div className="md:col-span-6">
                <div className="bg-[#F7F3EA] border border-[#E7E2D8] rounded-2xl p-6">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#575B57] pb-4 border-b border-[#E7E2D8]">
                    <span className="font-semibold text-[#174D3A]">{currentTab.label} · {currentTab.count}</span>
                    <span className="tabular-nums">{currentTab.sampleTemp} °C · Airfryer</span>
                  </div>

                  <div className="py-5">
                    <h3 className="font-display text-xl font-bold text-[#262A27]">
                      {currentTab.sampleTitle}
                    </h3>
                    <p className="text-sm text-[#575B57] mt-1">{currentTab.note}</p>
                  </div>

                  <div className="bg-[#FFFFFF] border border-[#E7E2D8] rounded-xl p-4 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-[#575B57] block">Temporizador de receta</span>
                      <span className="font-display text-3xl font-bold text-[#262A27] tabular-nums">
                        {formatTimer(timerSeconds)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setTimerRunning((r) => !r)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#174D3A] hover:bg-[#113B2C] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        {timerRunning ? (
                          <>
                            <Pause className="w-4 h-4" />
                            Pausar
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4" />
                            Iniciar
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTimerRunning(false);
                          setTimerSeconds(currentTab.sampleMinutes * 60);
                        }}
                        aria-label="Reiniciar temporizador"
                        className="p-2.5 rounded-xl border border-[#E7E2D8] bg-[#FFFFFF] text-[#575B57] hover:text-[#262A27] transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* LOS 10 BENEFICIOS COTIDIANOS */}
          <section className="max-w-5xl mx-auto py-12 md:py-16 px-4 sm:px-6 fade-in-section">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs sm:text-sm font-semibold text-[#174D3A] mb-2">
                Pensado para tu día a día
              </p>
              <h2
                className="font-display text-2xl sm:text-4xl font-bold text-[#262A27] leading-tight mb-3"
                style={{ textWrap: 'balance' }}
              >
                10 razones por las que esta App te devuelve la tranquilidad al comer
              </h2>
              <p className="text-base text-[#575B57]">
                Sin reglas complicadas ni ingredientes imposibles: solo cocina casera rica y amigable con tu glucosa.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
              {BENEFITS.map((item) => (
                <div
                  key={item.number}
                  className="benefit-card-lift bg-[#FFFFFF] border border-[#E7E2D8] rounded-2xl p-6 flex items-start gap-4"
                >
                  <span className="font-display text-lg font-bold text-[#174D3A] tabular-nums shrink-0 mt-0.5">
                    {item.number}.
                  </span>
                  <div>
                    <h3 className="font-bold text-base sm:text-lg text-[#262A27] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#575B57] mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* VITRINA DE RECETAS */}
          <section id="recetas" className="bg-[#FFFFFF] border-y border-[#E7E2D8] py-16 md:py-20 px-4 sm:px-6 fade-in-section">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div className="max-w-xl">
                  <p className="text-xs sm:text-sm font-semibold text-[#174D3A] mb-2">
                    Ejemplos reales de la App
                  </p>
                  <h2
                    className="font-display text-2xl sm:text-4xl font-bold text-[#262A27] leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    Mira lo que puedes preparar hoy mismo en tu cocina
                  </h2>
                </div>

                <div className="inline-flex flex-wrap items-center gap-2 self-start">
                  {[
                    { id: 'todas', label: 'Todas (4)' },
                    { id: 'salada', label: 'Platos Salados' },
                    { id: 'postre', label: 'Postres Dulces' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setRecipeFilter(tab.id as 'todas' | 'salada' | 'postre')}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        recipeFilter === tab.id
                          ? 'bg-[#174D3A] text-white border-[#174D3A]'
                          : 'bg-[#FFFFFF] text-[#262A27] border-[#E7E2D8] hover:border-[#174D3A]/40'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredRecipes.map((recipe) => (
                  <article
                    key={recipe.id}
                    className="group recipe-card-lift bg-[#F7F3EA] border border-[#E7E2D8] rounded-2xl overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEBE3]">
                      {!failedImages[recipe.id] ? (
                        <img
                          src={recipe.image}
                          alt={recipe.title}
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(recipe.id)}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Utensils className="w-8 h-8 text-[#174D3A]/50" />
                        </div>
                      )}
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="text-xs font-semibold text-[#174D3A] tabular-nums mb-2">
                        <span>{recipe.categoryLabel}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{recipe.timeMinutes} min</span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[#262A27] leading-snug mb-2">
                        {recipe.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#575B57] leading-relaxed mb-4 flex-1">
                        {recipe.summary}
                      </p>

                      <button
                        type="button"
                        onClick={() => setSelectedRecipe(recipe)}
                        className="text-left text-xs sm:text-sm font-semibold text-[#174D3A] hover:text-[#113B2C] transition-colors cursor-pointer"
                      >
                        Ver ingredientes y pasos →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* SECCIÓN DEDICADA A TESTIMONIOS REALES DE CLIENTES */}
          <section id="testimonios" className="bg-[#EFEBE3] border-b border-[#E7E2D8] py-16 md:py-20 px-4 sm:px-6 fade-in-section">
            <div className="max-w-5xl mx-auto">
              <div className="max-w-2xl mb-10">
                <p className="text-xs sm:text-sm font-semibold text-[#174D3A] mb-2">
                  Historias en cocinas reales
                </p>
                <h2
                  className="font-display text-2xl sm:text-4xl font-bold text-[#262A27] leading-tight mb-3"
                  style={{ textWrap: 'balance' }}
                >
                  Lo que cuentan quienes ya cocinan con la App en casa
                </h2>
                <p className="text-sm text-[#575B57] leading-relaxed">
                  Experiencias individuales compartidas con autorización por compradores reales. Cada persona tiene una rutina distinta y los resultados varían según sus hábitos y seguimiento médico.
                </p>
              </div>

              {/* ESPACIO ORGÁNICO PARA TESTIMONIOS / CAPTURAS AUTORIZADAS */}
              <div className="grid md:grid-cols-3 gap-6">
                {TESTIMONIALS.map((t) => (
                  <div
                    key={t.id}
                    className="bg-[#FFFFFF] border border-[#E7E2D8] rounded-2xl p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#575B57] pb-4 mb-4 border-b border-[#E7E2D8]">
                        <span className="font-semibold text-[#174D3A]">{t.dateLabel}</span>
                        <span>{t.context}</span>
                      </div>

                      <p className="text-sm text-[#575B57] leading-relaxed mb-3">
                        “{t.before}”
                      </p>
                      <p className="text-sm font-medium text-[#262A27] leading-relaxed mb-5">
                        “{t.outcome}”
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E7E2D8]">
                      <p className="font-semibold text-sm text-[#262A27]">{t.name}</p>
                      <p className="text-xs text-[#575B57] mt-0.5">{t.location}</p>
                      <p className="text-xs text-[#174D3A] font-medium mt-2">
                        Receta favorita: {t.favoriteRecipe}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* OFERTA PRINCIPAL + CHECKOUT CAKTO */}
          <section id="oferta" className="max-w-3xl mx-auto py-16 md:py-20 px-4 sm:px-6 fade-in-section">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: REVEAL_EASE }}
              className="bg-[#FFFFFF] border border-[#174D3A]/25 rounded-3xl p-7 sm:p-11 shadow-[0_20px_50px_-24px_rgba(23,77,58,0.18)]"
            >
              <div className="text-center mb-8">
                <p className="text-xs sm:text-sm font-semibold text-[#174D3A] mb-2">
                  Acceso completo e inmediato
                </p>
                <h2
                  className="font-display text-2xl sm:text-4xl font-bold text-[#262A27] leading-tight mb-3"
                  style={{ textWrap: 'balance' }}
                >
                  Tu cocina sin azúcar empieza hoy con “Airfryer Cero Azúcar”
                </h2>
                <p className="text-sm sm:text-base text-[#575B57] max-w-lg mx-auto">
                  Úsala desde el navegador de tu celular, tablet o computadora sin instalar aplicaciones pesadas.
                </p>
              </div>

              <ul className="max-w-md mx-auto space-y-3.5 mb-8 text-sm sm:text-base text-[#262A27]">
                {[
                  {
                    bold: 'App interactiva con 250 recetas',
                    rest: ' (platos salados y postres dulces)',
                  },
                  {
                    bold: 'Temporizador de Airfryer',
                    rest: ' integrado dentro de cada preparación',
                  },
                  {
                    bold: 'Regalo 1:',
                    rest: ' Tabla de sustituciones simples para el súper',
                  },
                  {
                    bold: 'Regalo 2:',
                    rest: ' Guía de desayunos rápidos en 10 minutos',
                  },
                  {
                    bold: 'Acceso vitalicio',
                    rest: ' con un solo pago, sin cuotas mensuales',
                  },
                ].map((line) => (
                  <li key={line.bold} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#E3EFE8] text-[#174D3A] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                    <span className="leading-snug text-[#575B57]">
                      <strong className="font-semibold text-[#262A27]">{line.bold}</strong>
                      {line.rest}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="bg-[#F7F3EA] border border-[#E7E2D8] rounded-2xl p-6 text-center mb-7">
                <p className="text-sm text-[#575B57] line-through tabular-nums">
                  Valor habitual: $47.00 USD
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#174D3A] mt-1">
                  Hoy llevas todo por un único pago de:
                </p>
                <div className="font-display text-5xl sm:text-6xl font-extrabold text-[#262A27] my-2 tabular-nums">
                  $9.90 <span className="text-lg sm:text-xl font-sans font-medium text-[#575B57]">USD</span>
                </div>
                <p className="text-xs text-[#575B57]">
                  Pago único seguro vía Cakto · Conversión automática a tu moneda local
                </p>
              </div>

              <a
                href={LANDING_CONFIG.CAKTO_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCheckoutClick}
                className="block w-full text-center bg-[#174D3A] hover:bg-[#113B2C] text-white font-semibold text-base sm:text-lg py-4 sm:py-5 px-6 rounded-2xl shadow-[0_12px_28px_-10px_rgba(23,77,58,0.45)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D3A]"
              >
                Sí, quiero acceso a las 250 recetas
              </a>

              <div className="mt-6 pt-5 border-t border-[#E7E2D8] flex items-start sm:items-center justify-center gap-3 text-xs sm:text-sm text-[#575B57]">
                <ShieldCheck className="w-5 h-5 text-[#174D3A] shrink-0 mt-0.5 sm:mt-0" />
                <span>
                  <strong className="font-semibold text-[#262A27]">Garantía tranquila de 7 días:</strong>{' '}
                  prueba las recetas en tu casa y, si sientes que no es para ti, te devolvemos el 100% sin rodeos.
                </span>
              </div>
            </motion.div>
          </section>

          {/* PREGUNTAS FRECUENTES */}
          <section id="preguntas" className="max-w-3xl mx-auto pb-16 md:pb-20 px-4 sm:px-6 fade-in-section">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#262A27] text-center mb-8">
              Dudas comunes antes de empezar
            </h2>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.q}
                    className="bg-[#FFFFFF] border border-[#E7E2D8] rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-semibold text-sm sm:text-base text-[#262A27]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#575B57] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 text-sm text-[#575B57] leading-relaxed border-t border-[#E7E2D8]/60 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </main>

        {/* FOOTER TRANQUILO */}
        <footer className="bg-[#EFEBE3] border-t border-[#E7E2D8] py-10 px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <p className="font-display text-lg font-bold text-[#174D3A] mb-3">
              Airfryer Cero Azúcar
            </p>
            <p className="text-xs text-[#575B57] leading-relaxed max-w-2xl mx-auto">
              Aviso importante: Este material digital tiene fines estrictamente informativos y culinarios. Las recetas no reemplazan el criterio, diagnóstico ni tratamiento de un profesional de la salud. Consulta siempre con tu médico antes de modificar tu medicación o plan alimenticio.
            </p>
            <p className="mt-5 text-xs text-[#575B57]">
              © 2026 Airfryer Cero Azúcar · Todos los derechos reservados.
            </p>
          </div>
        </footer>

        {/* MODAL DE DETALLE DE RECETA */}
        {selectedRecipe && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="recipe-modal-title"
            className="fixed inset-0 z-50 bg-[#262A27]/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedRecipe(null)}
          >
            <div
              className="bg-[#FFFFFF] border border-[#E7E2D8] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] bg-[#EFEBE3]">
                {!failedImages[selectedRecipe.id] && (
                  <img
                    src={selectedRecipe.image}
                    alt={selectedRecipe.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setSelectedRecipe(null)}
                  aria-label="Cerrar receta"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FFFFFF]/95 text-[#262A27] flex items-center justify-center shadow-sm hover:bg-[#F7F3EA] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 max-h-[65vh] overflow-y-auto">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#174D3A] mb-2 tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    {selectedRecipe.sugar}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedRecipe.timeMinutes} min
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-[#174D3A]" />
                    {selectedRecipe.tempCelsius} °C
                  </span>
                </div>

                <h3
                  id="recipe-modal-title"
                  className="font-display text-2xl font-bold text-[#262A27] mb-4"
                >
                  {selectedRecipe.title}
                </h3>

                <div className="mb-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-[#575B57] mb-2">
                    Ingredientes simples
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#262A27]">
                    {selectedRecipe.ingredients.map((ing) => (
                      <li key={ing} className="flex items-start gap-2">
                        <span className="text-[#174D3A] mt-1">•</span>
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-[#575B57] mb-2">
                    Preparación en Airfryer
                  </h4>
                  <ol className="space-y-2 text-sm text-[#575B57]">
                    {selectedRecipe.steps.map((step, i) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="font-semibold text-[#174D3A] tabular-nums">{i + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <a
                  href="#oferta"
                  onClick={() => setSelectedRecipe(null)}
                  className="block w-full text-center bg-[#174D3A] hover:bg-[#113B2C] text-white font-semibold py-3.5 rounded-xl transition-colors"
                >
                  Desbloquear las 250 recetas
                </a>
              </div>
            </div>
          </div>
        )}

        {/* AVISO DE CHECKOUT CAKTO CUANDO EL ENLACE AÚN ES #CHECKOUT_CAKTO */}
        {checkoutNoticeOpen && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-[#262A27]/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setCheckoutNoticeOpen(false)}
          >
            <div
              className="bg-[#FFFFFF] border border-[#E7E2D8] rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="font-display text-xl font-bold text-[#262A27]">
                  Espacio listo para tu enlace de Cakto
                </h3>
                <button
                  type="button"
                  onClick={() => setCheckoutNoticeOpen(false)}
                  aria-label="Cerrar aviso"
                  className="p-1.5 rounded-lg text-[#575B57] hover:text-[#262A27] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-[#575B57] leading-relaxed mb-4">
                Este botón está conectado a la variable <code className="px-1.5 py-0.5 rounded bg-[#EFEBE3] text-[#262A27] text-xs">CAKTO_CHECKOUT_URL</code>. Al pegar tu enlace real de pago de Cakto, tus compradores irán directo al checkout.
              </p>
              <button
                type="button"
                onClick={() => setCheckoutNoticeOpen(false)}
                className="w-full py-3 rounded-xl bg-[#174D3A] hover:bg-[#113B2C] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
