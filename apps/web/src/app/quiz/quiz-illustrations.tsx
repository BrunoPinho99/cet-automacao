'use client';

import React from 'react';

export type QuizIllustrationKey =
  | 'team_small'
  | 'team_growing'
  | 'team_medium'
  | 'team_large'
  | 'pgr_ok'
  | 'pgr_expired'
  | 'pgr_missing'
  | 'pgr_unsure'
  | 'pcmso_ok'
  | 'pcmso_expired'
  | 'pcmso_missing'
  | 'pcmso_unsure'
  | 'aso_ok'
  | 'aso_partial'
  | 'aso_none'
  | 'esocial_ok'
  | 'esocial_pending'
  | 'esocial_never'
  | 'ltcat_ok'
  | 'ltcat_missing'
  | 'ltcat_incident';

interface IllustrationProps {
  type: QuizIllustrationKey;
  className?: string;
}

/**
 * Ilustrações vetoriais de alta precisão para os cards visuais do Quiz SST.
 * Seguem a paleta corporativa CET / Meta (#0064e0, #0a1317, #f1f4f7).
 */
export function QuizOptionImage({ type, className = 'w-full h-28' }: IllustrationProps) {
  switch (type) {
    case 'team_small':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#F1F4F7" />
          <rect x="34" y="22" width="132" height="68" rx="12" fill="#FFFFFF" stroke="#DEE3E9" strokeWidth="1.5" />
          <circle cx="82" cy="48" r="11" fill="#0064E0" fillOpacity="0.14" stroke="#0064E0" strokeWidth="2" />
          <path d="M64 76c0-9 8-14 18-14s18 5 18 14" stroke="#0064E0" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="118" cy="51" r="9" fill="#0A1317" fillOpacity="0.08" stroke="#5D6C7B" strokeWidth="1.8" />
          <path d="M104 76c0-7 6-11 14-11s14 4 14 11" stroke="#5D6C7B" strokeWidth="2" strokeLinecap="round" />
          <rect x="46" y="30" width="24" height="6" rx="3" fill="#E3E7FC" />
        </svg>
      );

    case 'team_growing':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#F1F4F7" />
          <rect x="28" y="18" width="144" height="74" rx="12" fill="#FFFFFF" stroke="#DEE3E9" strokeWidth="1.5" />
          <circle cx="68" cy="48" r="9" fill="#0064E0" fillOpacity="0.15" stroke="#0064E0" strokeWidth="1.8" />
          <path d="M54 74c0-7 6-11 14-11s14 4 14 11" stroke="#0064E0" strokeWidth="2" strokeLinecap="round" />
          <circle cx="100" cy="44" r="11" fill="#0064E0" stroke="#0064E0" strokeWidth="1.5" />
          <path d="M82 76c0-9 8-14 18-14s18 5 18 14" fill="#0064E0" fillOpacity="0.12" stroke="#0064E0" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="132" cy="48" r="9" fill="#0064E0" fillOpacity="0.15" stroke="#0064E0" strokeWidth="1.8" />
          <path d="M118 74c0-7 6-11 14-11s14 4 14 11" stroke="#0064E0" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'team_medium':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#F1F4F7" />
          <rect x="26" y="20" width="148" height="70" rx="12" fill="#FFFFFF" stroke="#DEE3E9" strokeWidth="1.5" />
          <rect x="44" y="40" width="32" height="38" rx="4" fill="#0064E0" fillOpacity="0.1" stroke="#0064E0" strokeWidth="1.8" />
          <rect x="84" y="30" width="32" height="48" rx="4" fill="#0064E0" fillOpacity="0.18" stroke="#0064E0" strokeWidth="1.8" />
          <rect x="124" y="44" width="32" height="34" rx="4" fill="#0A1317" fillOpacity="0.06" stroke="#5D6C7B" strokeWidth="1.8" />
          <rect x="52" y="48" width="6" height="6" rx="1" fill="#0064E0" />
          <rect x="62" y="48" width="6" height="6" rx="1" fill="#0064E0" />
          <rect x="92" y="38" width="6" height="6" rx="1" fill="#0064E0" />
          <rect x="102" y="38" width="6" height="6" rx="1" fill="#0064E0" />
          <rect x="92" y="50" width="6" height="6" rx="1" fill="#0064E0" />
          <rect x="102" y="50" width="6" height="6" rx="1" fill="#0064E0" />
        </svg>
      );

    case 'team_large':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#0A1317" />
          <rect x="34" y="28" width="42" height="58" rx="6" fill="#1C2830" stroke="#0091FF" strokeWidth="1.6" />
          <rect x="80" y="18" width="46" height="68" rx="6" fill="#0064E0" fillOpacity="0.28" stroke="#0091FF" strokeWidth="2" />
          <rect x="130" y="36" width="36" height="50" rx="6" fill="#1C2830" stroke="#5D6C7B" strokeWidth="1.6" />
          <circle cx="152" cy="24" r="9" fill="#0091FF" />
          <path d="M148 24h8M152 20v8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <rect x="90" y="30" width="8" height="8" rx="1.5" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="106" y="30" width="8" height="8" rx="1.5" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="90" y="46" width="8" height="8" rx="1.5" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="106" y="46" width="8" height="8" rx="1.5" fill="#FFFFFF" fillOpacity="0.85" />
        </svg>
      );

    case 'pgr_ok':
    case 'pcmso_ok':
    case 'ltcat_ok':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#ECFDF5" />
          <rect x="52" y="18" width="76" height="74" rx="10" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1.8" />
          <rect x="64" y="32" width="42" height="6" rx="3" fill="#0A1317" fillOpacity="0.16" />
          <rect x="64" y="45" width="52" height="5" rx="2.5" fill="#5D6C7B" fillOpacity="0.25" />
          <rect x="64" y="56" width="46" height="5" rx="2.5" fill="#5D6C7B" fillOpacity="0.25" />
          <rect x="64" y="67" width="32" height="5" rx="2.5" fill="#5D6C7B" fillOpacity="0.25" />
          <circle cx="134" cy="68" r="20" fill="#10B981" />
          <path d="M125 68l6 6 12-13" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'pgr_expired':
    case 'pcmso_expired':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#FFFBEB" />
          <rect x="52" y="18" width="76" height="74" rx="10" fill="#FFFFFF" stroke="#FDE68A" strokeWidth="1.8" />
          <rect x="64" y="32" width="42" height="6" rx="3" fill="#D97706" fillOpacity="0.3" />
          <rect x="64" y="45" width="52" height="5" rx="2.5" fill="#5D6C7B" fillOpacity="0.2" />
          <rect x="64" y="56" width="40" height="5" rx="2.5" fill="#5D6C7B" fillOpacity="0.2" />
          <circle cx="134" cy="68" r="20" fill="#F59E0B" />
          <path d="M134 59v10l6 4" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'pgr_missing':
    case 'pcmso_missing':
    case 'ltcat_missing':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#FEF2F2" />
          <rect x="52" y="18" width="76" height="74" rx="10" fill="#FFFFFF" stroke="#FECACA" strokeWidth="1.8" />
          <path d="M72 44h36M72 56h28" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 6" />
          <circle cx="134" cy="68" r="20" fill="#EF4444" />
          <path d="M127 61l14 14M141 61l-14 14" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'pgr_unsure':
    case 'pcmso_unsure':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#F1F4F7" />
          <rect x="52" y="18" width="76" height="74" rx="10" fill="#FFFFFF" stroke="#DEE3E9" strokeWidth="1.8" />
          <rect x="64" y="34" width="46" height="6" rx="3" fill="#CBD5E1" />
          <rect x="64" y="48" width="38" height="5" rx="2.5" fill="#E2E8F0" />
          <circle cx="134" cy="68" r="20" fill="#0064E0" />
          <path d="M128 63c0-3.3 2.7-6 6-6s6 2.7 6 6c0 2.5-1.5 4.2-3.7 5.2-1.4.6-2.3 1.5-2.3 3v.8" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="134" cy="78" r="1.8" fill="#FFFFFF" />
        </svg>
      );

    case 'aso_ok':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#ECFDF5" />
          <rect x="44" y="22" width="112" height="66" rx="12" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1.8" />
          <path d="M62 56h18l6-14 8 26 7-18 5 6h22" stroke="#10B981" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="144" cy="38" r="10" fill="#10B981" />
          <path d="M140 38l3 3 5-6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'aso_partial':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#FFFBEB" />
          <rect x="44" y="22" width="112" height="66" rx="12" fill="#FFFFFF" stroke="#FDE68A" strokeWidth="1.8" />
          <rect x="58" y="40" width="54" height="8" rx="4" fill="#10B981" fillOpacity="0.25" />
          <rect x="58" y="40" width="32" height="8" rx="4" fill="#F59E0B" />
          <rect x="58" y="56" width="84" height="6" rx="3" fill="#E2E8F0" />
          <circle cx="144" cy="38" r="10" fill="#F59E0B" />
          <path d="M144 33v6M144 43h.01" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'aso_none':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#FEF2F2" />
          <rect x="44" y="22" width="112" height="66" rx="12" fill="#FFFFFF" stroke="#FECACA" strokeWidth="1.8" />
          <path d="M64 55h72" stroke="#FCA5A5" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 5" />
          <circle cx="144" cy="38" r="10" fill="#EF4444" />
          <path d="M140 34l8 8M148 34l-8 8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'esocial_ok':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#EFF6FF" />
          <rect x="40" y="24" width="120" height="62" rx="12" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.8" />
          <rect x="54" y="38" width="44" height="16" rx="8" fill="#0064E0" />
          <text x="76" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="sans-serif">
            S-2240
          </text>
          <path d="M106 46h22" stroke="#0064E0" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 3" />
          <circle cx="140" cy="46" r="10" fill="#10B981" />
          <path d="M136 46l3 3 5-6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="54" y="64" width="92" height="8" rx="4" fill="#E0F2FE" />
        </svg>
      );

    case 'esocial_pending':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#FFFBEB" />
          <rect x="40" y="24" width="120" height="62" rx="12" fill="#FFFFFF" stroke="#FDE68A" strokeWidth="1.8" />
          <rect x="54" y="38" width="44" height="16" rx="8" fill="#F59E0B" />
          <text x="76" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="sans-serif">
            S-2220
          </text>
          <circle cx="140" cy="46" r="10" fill="#F59E0B" />
          <path d="M140 41v5M140 50h.01" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="54" y="64" width="60" height="8" rx="4" fill="#FEF3C7" />
        </svg>
      );

    case 'esocial_never':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#FEF2F2" />
          <rect x="40" y="24" width="120" height="62" rx="12" fill="#FFFFFF" stroke="#FECACA" strokeWidth="1.8" />
          <rect x="54" y="38" width="44" height="16" rx="8" fill="#EF4444" />
          <text x="76" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="sans-serif">
            eSocial
          </text>
          <circle cx="140" cy="46" r="10" fill="#EF4444" />
          <path d="M136 42l8 8M144 42l-8 8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <rect x="54" y="64" width="92" height="8" rx="4" fill="#FEE2E2" />
        </svg>
      );

    case 'ltcat_incident':
      return (
        <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
          <rect width="200" height="110" rx="14" fill="#FEF2F2" />
          <path d="M100 22l38 66H62l38-66z" fill="#EF4444" fillOpacity="0.14" stroke="#EF4444" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M100 45v18" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="100" cy="73" r="2.5" fill="#EF4444" />
        </svg>
      );
  }
}

/**
 * Banner ilustrativo do topo de cada pergunta do quiz.
 */
export function QuizStepHeroImage({ stepIndex }: { stepIndex: number }) {
  const configs = [
    {
      badge: 'Etapa 1 • Porte Operacional',
      title: 'Quantos colaboradores atuam na sua empresa?',
      accent: '#0064e0',
      bg: 'from-[#f1f4f7] to-white',
    },
    {
      badge: 'Etapa 2 • NR-01 Obrigatória',
      title: 'Como está o PGR (Programa de Gerenciamento de Riscos)?',
      accent: '#0064e0',
      bg: 'from-[#eff6ff] to-white',
    },
    {
      badge: 'Etapa 3 • NR-07 Medicina do Trabalho',
      title: 'A empresa possui PCMSO vigente assinado por médico?',
      accent: '#0064e0',
      bg: 'from-[#f1f4f7] to-white',
    },
    {
      badge: 'Etapa 4 • Controle Ocupacional',
      title: 'Os exames médicos (ASO) estão sendo feitos no prazo?',
      accent: '#0064e0',
      bg: 'from-[#eff6ff] to-white',
    },
    {
      badge: 'Etapa 5 • Eventos S-2210 / S-2220 / S-2240',
      title: 'Sua empresa transmite os eventos de SST ao eSocial?',
      accent: '#0064e0',
      bg: 'from-[#f1f4f7] to-white',
    },
    {
      badge: 'Etapa 6 • LTCAT & Passivo Trabalhista',
      title: 'Qual a situação do LTCAT e histórico de fiscalizações?',
      accent: '#0064e0',
      bg: 'from-[#eff6ff] to-white',
    },
  ];

  const item = configs[stepIndex] || configs[0];

  return (
    <div className={`rounded-2xl bg-gradient-to-br ${item.bg} border border-[#dee3e9] p-4 sm:p-5 flex items-center justify-between gap-4`}>
      <div className="space-y-1">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0064e0]/10 text-[#0064e0] text-[11px] font-bold uppercase tracking-wider">
          {item.badge}
        </span>
        <h2 className="text-lg sm:text-2xl font-bold text-[#0a1317] tracking-tight leading-snug">
          {item.title}
        </h2>
      </div>
      <div className="hidden sm:flex shrink-0 w-14 h-14 rounded-2xl bg-[#0064e0]/10 border border-[#0064e0]/20 items-center justify-center text-[#0064e0] font-black text-lg">
        0{stepIndex + 1}
      </div>
    </div>
  );
}
