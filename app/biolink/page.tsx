"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import gsap from "gsap";
import {
  MessageCircle,
  Share2,
  Check,
  ArrowUpRight,
  X,
  Copy,
} from "lucide-react";
import {
  surgeryWhatsapp,
  UnifiedConveniosModal,
} from "@/components/site-chrome";
import { TestimonialsSection } from "@/components/testimonials-section";

function whatsappUrl(phone: string, clinic: string) {
  const text = `Olá! Gostaria de agendar uma consulta com o Dr. Raimundo Aldemar, otorrinolaringologista, na ${clinic}.`;
  return `https://wa.me/55${phone}?text=${encodeURIComponent(text)}`;
}

const clinics = [
  {
    id: "asanorte",
    label: "Asa Norte · Otorhynus",
    clinicName: "Otorhynus (Asa Norte)",
    whatsapp: "61985743764",
  },
  {
    id: "gama",
    label: "Gama · Otogama",
    clinicName: "Otogama (Gama)",
    whatsapp: "61983466377",
  },
  {
    id: "taguatinga",
    label: "Taguatinga · CDO",
    clinicName: "CDO Otorrino (Taguatinga)",
    whatsapp: "61983230103",
  },
];

const coverSlides = [
  {
    src: "/media/infantil.jpg",
    alt: "Dr. Raimundo Aldemar acolhendo pequeno paciente",
    pos: "50% 20%",
  },
  {
    src: "/media/super-herois-kids2.jpeg",
    alt: "Dr. Raimundo Aldemar com pequeno paciente vestido de Super-Homem",
    pos: "50% 34%",
  },
  {
    src: "/media/super-herois-kids3.jpeg",
    alt: "Dr. Raimundo Aldemar com criança caracterizada de super-herói no centro cirúrgico",
    pos: "50% 34%",
  },
  {
    src: "/media/super-herois-kids4.jpeg",
    alt: "Dr. Raimundo Aldemar acolhendo pequena paciente com capa e máscara rosa",
    pos: "50% 22%",
  },
  {
    src: "/media/super-herois-kids5.jpeg",
    alt: "Dr. Raimundo Aldemar no consultório com pequeno paciente fantasiado de Homem-Aranha",
    pos: "50% 30%",
  },
  {
    src: "/media/super-herois-kids6.jpeg",
    alt: "Dr. Raimundo Aldemar com pequeno paciente caracterizado de Batman",
    pos: "50% 24%",
  },
  {
    src: "/media/background-hero-section.jpg",
    alt: "Dr. Raimundo Aldemar em procedimento cirúrgico otorrinolaringológico",
    pos: "64% 28%",
  },
  {
    src: "/media/consulta.jpg",
    alt: "Dr. Raimundo Aldemar em atendimento clínico para adultos",
    pos: "50% 22%",
  },
  {
    src: "/media/cirurgia.jpg",
    alt: "Dr. Raimundo Aldemar com fotóforo cirúrgico",
    pos: "64% 25%",
  },
  {
    src: "/media/exame-nasal.jpg",
    alt: "Dr. Raimundo Aldemar realizando exame nasal em consultório",
    pos: "50% 34%",
  },
];

export default function BiolinkPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const introStartedRef = useRef(false);
  const introTlRef = useRef<gsap.core.Timeline | null>(null);
  const [copied, setCopied] = useState(false);
  const [conveniosModalOpen, setConveniosModalOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [coverIdx, setCoverIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setCoverIdx((prev) => (prev + 1) % coverSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!introStartedRef.current) {
      introStartedRef.current = true;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) {
        if (introRef.current) introRef.current.style.display = "none";
      } else {
        const introTl = gsap.timeline({
          onComplete: () => {
            if (introRef.current) introRef.current.style.display = "none";
          },
        });
        introTlRef.current = introTl;

        introTl
          .fromTo(
            ".intro-bg-photo",
            { opacity: 0, scale: 1.08, x: 22 },
            {
              opacity: 1,
              scale: 1.02,
              x: 0,
              duration: 1.35,
              ease: "power2.out",
            },
            0
          )
          .to(
            ".intro-logo",
            { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: "power2.out" },
            0.15
          )
          .to(
            ".intro-divider",
            { scaleX: 1, opacity: 1, duration: 0.5, ease: "power2.out" },
            "-=0.35"
          )
          .to(
            ".intro-subtitle",
            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
            "-=0.35"
          )
          .to(".intro-skip-hint", { opacity: 0.75, duration: 0.4 }, "-=0.2")
          .to(".intro-content", {
            opacity: 0,
            y: -16,
            duration: 0.45,
            ease: "power2.in",
            delay: 1.35,
          })
          .to(
            ".intro-bg-photo",
            { scale: 1, yPercent: 18, duration: 0.85, ease: "power4.inOut" },
            "-=0.12"
          )
          .to(
            ".site-intro",
            { yPercent: -100, duration: 0.85, ease: "power4.inOut" },
            "<"
          )
          .fromTo(
            ".cinematic-hero-cover",
            { opacity: 0.85 },
            { opacity: 1, duration: 1.0, ease: "power2.out" },
            "-=0.6"
          )
          .fromTo(
            ".profile-avatar-wrap",
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" },
            "-=0.65"
          )
          .fromTo(
            ".profile-meta-item",
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              stagger: 0.06,
              ease: "power2.out",
            },
            "-=0.45"
          )
          .fromTo(
            "#unidades-header",
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
            "-=0.3"
          )
          .fromTo(
            ".clinic-row-clean",
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              stagger: 0.07,
              ease: "power2.out",
            },
            "-=0.28"
          )
          .fromTo(
            ".biolink-menu-item",
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.06,
              ease: "power2.out",
            },
            "-=0.2"
          )
          .fromTo(
            ".cinematic-footer",
            { opacity: 0 },
            { opacity: 1, duration: 0.4, ease: "power2.out" },
            "-=0.15"
          );
      }
    }
  }, []);

  const officialLinksUrl = "https://www.drraimundoaldemar.com.br/links";
  const shareText =
    "Dr. Raimundo Aldemar — Otorrinolaringologista em Brasília (Criança e Adulto). Agende sua consulta ou cirurgia:";

  const copyLinksUrl = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(officialLinksUrl);
      } else {
        const ta = document.createElement("textarea");
        ta.value = officialLinksUrl;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: "Dr. Raimundo Aldemar — Otorrinolaringologista em Brasília",
      text: shareText,
      url: officialLinksUrl,
    };

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") {
          return;
        }
      }
    }
    setShareModalOpen(true);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col justify-between"
    >
      {/* 0. SITE INTRO OVERLAY */}
      <div
        ref={introRef}
        className="site-intro"
        id="site-intro"
        onClick={() => {
          if (introTlRef.current) {
            introTlRef.current.progress(1);
          }
          if (introRef.current) {
            introRef.current.style.display = "none";
          }
        }}
        role="banner"
        aria-label="Apresentação inicial Dr. Raimundo Aldemar"
      >
        <div className="intro-bg-photo" aria-hidden="true" />
        <div className="intro-bg-shade" aria-hidden="true" />
        <div className="intro-content">
          <img
            src="/media/logo.png"
            alt="Dr. Raimundo Aldemar — Médico Otorrinolaringologista"
            className="intro-logo"
            width="640"
            height="213"
          />
          <div className="intro-divider" />
          <div className="intro-subtitle">
            <span className="intro-crm">
              Otorrinolaringologista · CRM-DF 20094 · RQE 13936
            </span>
            <span className="intro-ref-badge">REFERÊNCIA</span>
            <span className="intro-ref-title">em Cirurgia Infantil</span>
            <span className="intro-ref-sub">Amígdalas e Adenoide</span>
            <span className="intro-ref-count">+3 mil cirurgias</span>
          </div>
        </div>
        <span className="intro-skip-hint">
          Clique em qualquer lugar para avançar
        </span>
      </div>

      {/* 1. FUNDO OFF-WHITE (#FAF9F6) */}
      <div className="cinematic-bg-container" aria-hidden="true" />

      {/* 2. CAPA NO TOPO COM TROCA SUAVE (INFANTIL PRIMEIRO + ADULTO) */}
      <div className="cinematic-hero-cover relative w-full h-56 sm:h-64 overflow-hidden bg-[#FAF9F6]">
        {coverSlides.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            loading={index <= 1 ? "eager" : "lazy"}
            decoding="async"
            style={{ objectPosition: slide.pos }}
            className={`biolink-cover-slide${
              index === coverIdx ? " is-active" : ""
            }`}
          />
        ))}
        <div
          className="absolute inset-x-0 top-0 -bottom-1 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(250, 249, 246, 0) 0%, rgba(250, 249, 246, 0) 64%, rgba(250, 249, 246, 0.72) 86%, #FAF9F6 96%, #FAF9F6 100%)",
          }}
        />

        {/* Botão Compartilhar */}
        <button
          type="button"
          onClick={handleShare}
          className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/90 hover:bg-white text-[#1F2328] border border-[#E5E3DD] text-[11px] backdrop-blur-md transition-colors cursor-pointer"
          title="Compartilhar ou copiar link"
          aria-label="Compartilhar link do Dr. Raimundo Aldemar"
        >
          {copied ? (
            <>
              <Check size={13} className="text-[#1E9E4E]" />
              <span className="text-[#1E9E4E] font-semibold">Copiado</span>
            </>
          ) : (
            <Share2 size={14} className="text-[#1F2328]" />
          )}
        </button>
      </div>

      {/* 3. CONTEÚDO COMPACTO E CLEAN DO BIOLINK */}
      <main className="relative w-full max-w-[460px] mx-auto px-4 -mt-7 sm:-mt-8 pb-3 z-10 flex-1 flex flex-col">
        {/* IDENTIDADE CLEAN */}
        <section className="w-full flex flex-col items-center text-center mb-3.5">
          <h1 className="sr-only">
            Dr. Raimundo Aldemar — Otorrinolaringologista
          </h1>
          <img
            src="/media/logo.png"
            alt="Dr. Raimundo Aldemar — Médico Otorrinolaringologista"
            width="640"
            height="213"
            className="profile-avatar-wrap biolink-brand-logo"
          />

          <p className="profile-meta-item text-[12.5px] text-[#4B525A] leading-snug">
            Referência em{" "}
            <mark className="editorial-mark">
              atendimento infantil e adulto
            </mark>
          </p>
          <p className="profile-meta-item text-[11.5px] text-[#666E76] tracking-[0.02em] mt-1">
            CRM-DF 20094 · RQE 13936 · Brasília – DF
          </p>
          <Link
            href="/o-medico"
            className="profile-meta-item biolink-about-btn"
          >
            <span>Conheça o Dr. Raimundo</span>
            <ArrowUpRight size={13} />
          </Link>
        </section>

        {/* AGENDAMENTOS PELO WHATSAPP — 3 OPÇÕES COMPACTAS */}
        <section id="unidades" className="w-full mb-2.5">
          <h2 id="unidades-header" className="biolink-section-heading">
            Agendamentos pelo WhatsApp
          </h2>

          <div className="flex flex-col gap-1.5">
            {clinics.map((clinic) => (
              <a
                key={clinic.id}
                href={whatsappUrl(clinic.whatsapp, clinic.clinicName)}
                target="_blank"
                rel="noopener noreferrer"
                className="clinic-row-clean"
              >
                <span className="clinic-row-name">{clinic.label}</span>
                <span className="clinic-row-whatsapp-pill">
                  <MessageCircle size={13} className="shrink-0" />
                  <span>Agendar</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* OPÇÕES SECUNDÁRIAS PADRONIZADAS (SEM MARROM) */}
        <nav className="biolink-menu-list" aria-label="Mais informações">
          <button
            type="button"
            onClick={() => setConveniosModalOpen(true)}
            className="biolink-menu-item"
          >
            <span>Convênios atendidos</span>
            <span className="biolink-menu-cta">Clique aqui</span>
          </button>

          <a
            href={surgeryWhatsapp()}
            target="_blank"
            rel="noopener noreferrer"
            className="biolink-menu-item"
          >
            <span>Informações sobre cirurgias</span>
            <span className="biolink-menu-cta">Clique aqui</span>
          </a>

          <Link href="/" className="biolink-menu-item">
            <span>Site oficial</span>
            <span className="biolink-menu-cta">Clique aqui</span>
          </Link>
        </nav>
      </main>

      {/* AVALIAÇÕES NO GOOGLE */}
      <TestimonialsSection variant="biolink" />

      {/* MODAL UNIFICADO DE CONVÊNIOS */}
      <UnifiedConveniosModal
        open={conveniosModalOpen}
        onClose={() => setConveniosModalOpen(false)}
      />

      {/* MINI MODAL DE COMPARTILHAMENTO */}
      {shareModalOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="unified-convenios-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="biolink-share-title"
            onClick={() => setShareModalOpen(false)}
          >
            <div
              className="w-full max-w-[400px] bg-[#FAF9F6] border border-[#E5E3DD] rounded-2xl p-5 text-[#1F2328] shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#666E76] block mb-1">
                    COMPARTILHAR
                  </span>
                  <h3
                    id="biolink-share-title"
                    className="text-[17px] font-semibold text-[#1F2328] m-0"
                  >
                    Enviar links do Dr. Raimundo
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShareModalOpen(false)}
                  className="quick-booking-close"
                  aria-label="Fechar janela de compartilhamento"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex flex-col gap-2.5">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `${shareText} ${officialLinksUrl}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShareModalOpen(false)}
                  className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#1E9E4E] hover:bg-[#198A43] text-white font-semibold text-[13.5px] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle size={17} />
                    Compartilhar pelo WhatsApp
                  </span>
                  <ArrowUpRight size={16} />
                </a>

                <button
                  type="button"
                  onClick={copyLinksUrl}
                  className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white hover:bg-[#F2F1ED] border border-[#E5E3DD] text-[#1F2328] font-medium text-[13.5px] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    {copied ? (
                      <Check size={17} className="text-[#1E9E4E]" />
                    ) : (
                      <Copy size={16} className="text-[#4B525A]" />
                    )}
                    {copied ? "Link copiado!" : "Copiar link"}
                  </span>
                  <span className="text-[11px] text-[#666E76] truncate max-w-[165px]">
                    drraimundoaldemar.com.br/links
                  </span>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* RODAPÉ COMPACTO OFF-WHITE */}
      <footer className="cinematic-footer w-full border-t border-[#E5E3DD] bg-[#F3F2EE] py-3 px-4 sm:px-6 text-center flex flex-col items-center z-10">
        <p className="text-[11.5px] text-[#1F2328] font-medium">
          Dr. Raimundo Aldemar Silva Filho · Médico Otorrinolaringologista
        </p>
        <p className="text-[10.5px] text-[#666E76]">
          CRM-DF 20094 · RQE 13936 · Brasília — DF
        </p>
      </footer>
    </div>
  );
}
