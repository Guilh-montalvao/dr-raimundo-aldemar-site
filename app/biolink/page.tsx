"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import {
  MapPin,
  MessageCircle,
  Globe,
  Share2,
  Check,
  ArrowUpRight,
  ShieldCheck,
  X,
  Copy,
} from "lucide-react";
import {
  otorhynusConvenios,
  otogamaConvenios,
  cdoConvenios,
  surgeryWhatsapp,
  InstagramIcon,
  UnifiedConveniosModal,
  unifiedConvenios,
} from "@/components/site-chrome";
import { TestimonialsSection } from "@/components/testimonials-section";

const siteUrl = "https://drraimundoaldemar.com.br";
const instagramUrl =
  "https://www.instagram.com/raimundo.otorrino?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw==";

function whatsappUrl(phone: string, clinic: string) {
  const text = `Olá! Gostaria de agendar uma consulta com o Dr. Raimundo Aldemar, otorrinolaringologista, na ${clinic}.`;
  return `https://wa.me/55${phone}?text=${encodeURIComponent(text)}`;
}

interface Clinic {
  id: string;
  region: string;
  name: string;
  badge: string;
  address: string;
  neighborhood: string;
  whatsapp: string;
  phone: string;
  phoneRaw: string;
  mapUrl: string;
  image: string;
  convenios: { name: string; logo: string }[];
  featured?: boolean;
}

const clinics: Clinic[] = [
  {
    id: "asanorte",
    region: "ASA NORTE",
    name: "Unidade Otorhynus",
    badge: "Ed. Multiclínicas",
    address: "SHLN, Bloco J, Edifício Multiclínicas, Salas 102 a 104",
    neighborhood: "Asa Norte · Brasília, DF",
    whatsapp: "61985743764",
    phone: "(61) 3340-8859",
    phoneRaw: "+556133408859",
    mapUrl: "https://maps.app.goo.gl/aCMiRG8jYqY3nrcW8",
    image: "/media/otorhynus.jpg",
    convenios: otorhynusConvenios,
    featured: true,
  },
  {
    id: "gama",
    region: "GAMA",
    name: "Clínica Otogama",
    badge: "Gama Sul",
    address: "Quadra 01, Conjunto A, Lote 4, 1º andar",
    neighborhood: "Gama Sul · Brasília, DF",
    whatsapp: "61983466377",
    phone: "(61) 3254-0111",
    phoneRaw: "+556132540111",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Clinica+Otogama+Quadra+1+Gama+Sul",
    image: "/media/otogama.jpg",
    convenios: otogamaConvenios,
  },
  {
    id: "taguatinga",
    region: "TAGUATINGA",
    name: "CDO Otorrino",
    badge: "Hospital Anchieta",
    address: "Centro Médico Hospital Anchieta, Salas 111/112 B",
    neighborhood: "Área Especial 08/09/10, Setor C Norte",
    whatsapp: "61983230103",
    phone: "(61) 3352-6994",
    phoneRaw: "+556133526994",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=CDO+Otorrino+Hospital+Anchieta+Taguatinga",
    image: "/media/cdootorrino.jpg",
    convenios: cdoConvenios,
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
            delay: 0.45,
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
            ".cinematic-cover-img",
            { scale: 1.06, opacity: 0.85 },
            { scale: 1, opacity: 1, duration: 1.2, ease: "power2.out" },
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
              stagger: 0.07,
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
            ".cinematic-clinic-card",
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.08,
              ease: "power2.out",
            },
            "-=0.3"
          )
          .fromTo(
            ".official-link-card",
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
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
      {/* 0. SITE INTRO OVERLAY (Matches Home Page) */}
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
          <span className="intro-subtitle">
            OTORRINOLARINGOLOGISTA · BRASÍLIA, DF
          </span>
        </div>
        <span className="intro-skip-hint">
          Clique em qualquer lugar para avançar
        </span>
      </div>

      {/* 1. FUNDO EDITORIAL LUXO EM CSS PURO (SEM IMAGEM DE FUNDO) */}
      <div className="cinematic-bg-container" aria-hidden="true">
        <div className="biolink-ambient-glow" />
        <div className="biolink-micro-grid" />
      </div>

      {/* 2. CAPA COM DR. RAIMUNDO E A CRIANÇA (DEGRADÊ CREME LUMINOSO) */}
      <div className="cinematic-hero-cover relative w-full h-36 sm:h-44 md:h-48 overflow-hidden">
        <img
          src="/media/infantil.jpg"
          alt="Dr. Raimundo Aldemar acolhendo pequeno paciente"
          className="cinematic-cover-img w-full h-full object-cover object-[center_22%]"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(248, 245, 239, 0.04) 0%, rgba(248, 245, 239, 0.2) 48%, rgba(248, 245, 239, 0.88) 84%, #f8f5ef 100%)",
          }}
        />

        {/* Botão Compartilhar (ícone claro discreto) */}
        <button
          type="button"
          onClick={handleShare}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#fffefa]/90 hover:bg-[#fffefa] text-[#35291f] border border-[#dfd3c2] text-[11px] backdrop-blur-md transition-all cursor-pointer shadow-sm"
          title="Compartilhar ou copiar link"
          aria-label="Compartilhar link do Dr. Raimundo Aldemar"
        >
          {copied ? (
            <>
              <Check size={13} className="text-[#1f9d55]" />
              <span className="text-[#1f9d55] font-semibold">Copiado</span>
            </>
          ) : (
            <Share2 size={14} className="text-[#35291f]" />
          )}
        </button>
      </div>

      {/* 3. CONTEÚDO MINIMALISTA CLARO DO BIOLINK */}
      <main className="w-full max-w-[560px] mx-auto px-4 pb-8 z-10 flex-1 flex flex-col gap-3">
        {/* IDENTIDADE CLEAN */}
        <section className="w-full flex flex-col items-center text-center mb-1">
          <div className="profile-avatar-wrap -mt-10 sm:-mt-12 mb-2 z-20">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#fffefa]/95 border border-[#e5dac9] shadow-[0_10px_28px_rgba(53,41,31,0.1)] backdrop-blur-md transition-transform duration-300 hover:scale-[1.02]"
              aria-label="Instagram @raimundo.otorrino"
            >
              <img
                src="/media/dr-raimundo-consultorio.jpg"
                alt="Dr. Raimundo Aldemar"
                className="w-12 h-12 sm:w-13 sm:h-13 rounded-full object-cover object-[50%_18%] border-2 border-[#fffefa] ring-1 ring-[#d5c2aa] shrink-0"
                width="52"
                height="52"
              />
              <div className="text-left pr-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="font-heading text-[15px] sm:text-[16px] font-bold text-[#281e17] leading-tight">
                    Dr. Raimundo Aldemar
                  </span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="#1d9bf0"
                    aria-label="Perfil verificado"
                    className="shrink-0"
                  >
                    <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z" />
                  </svg>
                </div>
                <span className="text-[12px] text-[#74685d] block leading-tight mt-0.5">
                  @raimundo.otorrino
                </span>
              </div>
            </a>
          </div>

          <p className="profile-meta-item text-[11.5px] sm:text-[12px] tracking-[0.04em] text-[#8c7256] font-medium">
            Otorrinolaringologista · CRM-DF 20094 · RQE 13936
          </p>
        </section>

        {/* AS 3 UNIDADES DE ATENDIMENTO (CLEAN, CLARAS E SEM POLUIÇÃO NO FUNDO) */}
        <section id="unidades" className="flex flex-col gap-2.5">
          {clinics.map((clinic) => (
            <article
              key={clinic.id}
              className={`cinematic-clinic-card clinic-card-light ${
                clinic.featured ? "featured" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={clinic.image}
                    alt={clinic.name}
                    className="clinic-card-thumb"
                    width={48}
                    height={48}
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8c7256] block leading-none mb-1">
                      {clinic.region}
                    </span>
                    <h2 className="clinic-card-title truncate">
                      {clinic.name}
                    </h2>
                    <span className="text-[11px] text-[#74685d] block truncate mt-0.5">
                      {clinic.badge} · {clinic.convenios.length} convênios
                    </span>
                  </div>
                </div>

                <a
                  href={clinic.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#f3ece1] hover:bg-[#35291f] border border-[#dfd3c2] text-[#35291f] hover:text-[#fffefa] transition-colors shrink-0"
                  title={`Abrir mapa — ${clinic.name}`}
                  aria-label={`Abrir mapa — ${clinic.name}`}
                >
                  <MapPin size={14} />
                </a>
              </div>

              <a
                href={whatsappUrl(clinic.whatsapp, clinic.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-whatsapp w-full !justify-between !min-h-[38px] !text-[12.5px] !py-1.5 !px-4"
              >
                <span className="flex items-center gap-2">
                  <MessageCircle size={15} className="fill-white/20" />
                  <span>Agendar no WhatsApp</span>
                </span>
                <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </section>

        {/* BOTÃO UNIFICADO DE CONVÊNIOS (BUSCA RÁPIDA + FILTRO DAS 3 UNIDADES) */}
        <button
          type="button"
          onClick={() => setConveniosModalOpen(true)}
          className="official-link-card official-card px-4 py-3 flex items-center justify-between group transition-all w-full text-left cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#f3ece1] border border-[#dfd3c2] flex items-center justify-center text-[#80664b] shrink-0">
              <ShieldCheck size={17} />
            </div>
            <div className="min-w-0">
              <span className="biolink-action-title text-[#281e17] group-hover:text-[#80664b] transition-colors block truncate">
                Consultar Convênios Atendidos
              </span>
              <span className="text-[11px] text-[#74685d] block truncate">
                {unifiedConvenios.length} planos · Busque seu plano nas 3 unidades
              </span>
            </div>
          </div>
          <ArrowUpRight
            size={15}
            className="text-[#8c7256] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ml-2"
          />
        </button>

        {/* CANAL DIRETO DE CIRURGIAS (CLARO E LIMPO) */}
        <a
          href={surgeryWhatsapp()}
          target="_blank"
          rel="noopener noreferrer"
          className="official-link-card biolink-surgery-card group"
        >
          <img
            src="/media/cirurgia.jpg"
            alt="Agendar Cirurgia · Consultar Valores"
            className="biolink-surgery-thumb"
            width={48}
            height={48}
            loading="lazy"
          />
          <div className="biolink-surgery-info">
            <strong className="biolink-action-title">
              Agendar Cirurgia · Valores
            </strong>
            <span>Criança e Adulto · WhatsApp</span>
          </div>
          <span className="biolink-surgery-action" aria-hidden="true">
            <MessageCircle size={15} />
            <ArrowUpRight size={14} />
          </span>
        </a>

        {/* SITE OFICIAL & INSTAGRAM (1 LINHA CADA) */}
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="/"
            className="official-link-card official-card px-3.5 py-2.5 flex items-center justify-between group transition-all"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-full bg-[#f3ece1] border border-[#dfd3c2] flex items-center justify-center text-[#35291f] group-hover:bg-[#35291f] group-hover:text-[#fffefa] transition-all shrink-0">
                <Globe size={14} />
              </div>
              <span className="biolink-action-title text-[#281e17] group-hover:text-[#80664b] transition-colors truncate">
                Site Oficial
              </span>
            </div>
            <ArrowUpRight
              size={14}
              className="text-[#8c7256] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ml-1"
            />
          </a>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="official-link-card official-card px-3.5 py-2.5 flex items-center justify-between group transition-all"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-7 h-7 rounded-[8px] flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform shrink-0"
                style={{
                  background:
                    "radial-gradient(circle at 30% 107%, #FFD600 0%, #FF7A00 28%, #FF0069 58%, #D300C5 80%, #7638FA 100%)",
                }}
              >
                <InstagramIcon size={16} />
              </div>
              <span className="biolink-action-title text-[#281e17] group-hover:text-[#80664b] transition-colors truncate">
                Instagram
              </span>
            </div>
            <ArrowUpRight
              size={14}
              className="text-[#8c7256] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ml-1"
            />
          </a>
        </div>
      </main>

      {/* 3. DEPOIMENTOS HORIZONTAIS DO GOOGLE */}
      <TestimonialsSection variant="biolink" />

      {/* MODAL UNIFICADO DE CONVÊNIOS (CLARO) */}
      <UnifiedConveniosModal
        open={conveniosModalOpen}
        onClose={() => setConveniosModalOpen(false)}
      />

      {/* MINI MODAL DE COMPARTILHAMENTO (TEMA CLARO) */}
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
              className="w-full max-w-[400px] bg-[#f8f5ef] border border-[#dfd3c2] rounded-2xl p-5 text-[#35291f] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8c7256] block mb-1">
                    COMPARTILHAR
                  </span>
                  <h3
                    id="biolink-share-title"
                    className="text-[17px] font-semibold text-[#281e17] m-0"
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
                  className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#1fb556] text-white font-semibold text-[13.5px] transition-colors"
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
                  className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#fffefa] hover:bg-[#f3ece1] border border-[#dfd3c2] text-[#281e17] font-medium text-[13.5px] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    {copied ? (
                      <Check size={17} className="text-[#1f9d55]" />
                    ) : (
                      <Copy size={16} className="text-[#80664b]" />
                    )}
                    {copied ? "Link copiado!" : "Copiar link"}
                  </span>
                  <span className="text-[11px] text-[#74685d] truncate max-w-[165px]">
                    drraimundoaldemar.com.br/links
                  </span>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* 4. RODAPÉ CLARO COMPACTO */}
      <footer className="cinematic-footer w-full border-t border-[#e2d6c5] bg-[#f3ece1] py-3.5 px-4 sm:px-6 text-center flex flex-col items-center z-10">
        <p className="text-[11.5px] text-[#281e17] font-medium">
          Dr. Raimundo Aldemar Silva Filho · Médico Otorrinolaringologista
        </p>
        <p className="text-[10.5px] text-[#74685d]">
          CRM-DF 20094 · RQE 13936 · Brasília — DF
        </p>
      </footer>
    </div>
  );
}
