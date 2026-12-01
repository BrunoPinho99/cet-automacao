'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { SstScoreGauge } from '@/components/sst-score-gauge';
import {
  QuizOptionImage,
  QuizStepHeroImage,
  type QuizIllustrationKey,
} from './quiz-illustrations';

interface EmpresaItem {
  cnpj: string;
  razao_social: string;
  nome_fantasia?: string;
  cidade: string;
  uf: string;
  cnae_descricao?: string;
  grau_risco?: number;
}

interface QuizOption {
  value: string;
  label: string;
  subtitle: string;
  illustration: QuizIllustrationKey;
}

interface QuizStep {
  id: 'qtdColaboradores' | 'temPgr' | 'temPcmso' | 'temAso' | 'enviaEsocial' | 'ltcatEHistorico';
  options: QuizOption[];
}

const QUIZ_STEPS: QuizStep[] = [
  {
    id: 'qtdColaboradores',
    options: [
      {
        value: '1_5',
        label: '1 a 5 colaboradores',
        subtitle: 'Operação enxuta ou ME/EPP',
        illustration: 'team_small',
      },
      {
        value: '6_20',
        label: '6 a 20 colaboradores',
        subtitle: 'Equipe em expansão com rotinas de RH',
        illustration: 'team_growing',
      },
      {
        value: '21_50',
        label: '21 a 50 colaboradores',
        subtitle: 'Média operação com múltiplos cargos',
        illustration: 'team_medium',
      },
      {
        value: '50_plus',
        label: 'Mais de 50 colaboradores',
        subtitle: 'Operação robusta ou multi-unidades',
        illustration: 'team_large',
      },
    ],
  },
  {
    id: 'temPgr',
    options: [
      {
        value: 'vigente',
        label: 'Sim, vigente e atualizado',
        subtitle: 'Inventário de riscos e plano de ação em dia',
        illustration: 'pgr_ok',
      },
      {
        value: 'vencido',
        label: 'Temos, mas está vencido',
        subtitle: 'Precisa de revisão ou renovação anual',
        illustration: 'pgr_expired',
      },
      {
        value: 'nao_possui',
        label: 'Não possuímos ainda',
        subtitle: 'Nunca foi elaborado para a empresa',
        illustration: 'pgr_missing',
      },
      {
        value: 'nao_sei',
        label: 'Não sei informar',
        subtitle: 'Não temos certeza se está ativo',
        illustration: 'pgr_unsure',
      },
    ],
  },
  {
    id: 'temPcmso',
    options: [
      {
        value: 'vigente',
        label: 'Sim, vigente e assinado',
        subtitle: 'Coordenado por médico do trabalho',
        illustration: 'pcmso_ok',
      },
      {
        value: 'vencido',
        label: 'Está vencido',
        subtitle: 'Passou da validade anual obrigatória',
        illustration: 'pcmso_expired',
      },
      {
        value: 'nao_possui',
        label: 'Não possuímos PCMSO',
        subtitle: 'Sem programa médico ativo no momento',
        illustration: 'pcmso_missing',
      },
      {
        value: 'nao_sei',
        label: 'Não sei informar',
        subtitle: 'Preciso confirmar com a contabilidade/RH',
        illustration: 'pcmso_unsure',
      },
    ],
  },
  {
    id: 'temAso',
    options: [
      {
        value: 'em_dia',
        label: 'Todos em dia',
        subtitle: 'Admissionais, periódicos e demissionais ok',
        illustration: 'aso_ok',
      },
      {
        value: 'parcial',
        label: 'Fazemos parcialmente',
        subtitle: 'Alguns exames periódicos em atraso',
        illustration: 'aso_partial',
      },
      {
        value: 'nao_realiza',
        label: 'Não realizamos ASO',
        subtitle: 'Ainda não há controle clínico ocupacional',
        illustration: 'aso_none',
      },
    ],
  },
  {
    id: 'enviaEsocial',
    options: [
      {
        value: 'transmite',
        label: 'Sim, transmitimos em dia',
        subtitle: 'Eventos S-2210, S-2220 e S-2240 enviados',
        illustration: 'esocial_ok',
      },
      {
        value: 'pendente',
        label: 'Temos pendências',
        subtitle: 'Envio parcial ou com inconsistências',
        illustration: 'esocial_pending',
      },
      {
        value: 'nunca_enviou',
        label: 'Nunca enviamos',
        subtitle: 'Empresa ainda não transmitiu SST ao eSocial',
        illustration: 'esocial_never',
      },
    ],
  },
  {
    id: 'ltcatEHistorico',
    options: [
      {
        value: 'ok',
        label: 'LTCAT vigente e sem autuações',
        subtitle: 'Documentação previdenciária em conformidade',
        illustration: 'ltcat_ok',
      },
      {
        value: 'sem_ltcat',
        label: 'Sem LTCAT atualizado',
        subtitle: 'Ainda não temos laudo previdenciário vigente',
        illustration: 'ltcat_missing',
      },
      {
        value: 'com_historico',
        label: 'Já houve notificação ou acidente',
        subtitle: 'Histórico recente de fiscalização ou afastamento',
        illustration: 'ltcat_incident',
      },
    ],
  },
];

function formatarTelefoneInput(valor: string) {
  const digits = valor.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits.length > 0 ? `(${digits}` : '';
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function QuizSstPage() {
  const [etapa, setEtapa] = useState<number>(0); // 0..5 = perguntas, 6 = dados lead, 7 = analisando, 8 = resultado
  const [respostas, setRespostas] = useState({
    qtdColaboradores: '1_5' as '1_5' | '6_20' | '21_50' | '50_plus',
    temPgr: 'nao_possui' as 'vigente' | 'vencido' | 'nao_possui' | 'nao_sei',
    temPcmso: 'nao_possui' as 'vigente' | 'vencido' | 'nao_possui' | 'nao_sei',
    temAso: 'parcial' as 'em_dia' | 'parcial' | 'nao_realiza',
    enviaEsocial: 'nunca_enviou' as 'transmite' | 'pendente' | 'nunca_enviou',
    ltcatEHistorico: 'sem_ltcat' as 'ok' | 'sem_ltcat' | 'com_historico',
  });

  // Dados de captação do lead
  const [nomeLead, setNomeLead] = useState('');
  const [whatsappLead, setWhatsappLead] = useState('');
  const [emailLead, setEmailLead] = useState('');
  const [buscaEmpresa, setBuscaEmpresa] = useState('');
  const [sugestoes, setSugestoes] = useState<EmpresaItem[]>([]);
  const [mostrarDropdown, setMostrarDropdown] = useState(false);
  const [empresaSelecionada, setEmpresaSelecionada] = useState<EmpresaItem | null>(null);
  const [erroForm, setErroForm] = useState<string | null>(null);

  // Resultado Score
  const [scoreCalculado, setScoreCalculado] = useState<number>(0);
  const [pontosCriticos, setPontosCriticos] = useState<string[]>([]);
  const [gerandoCheckout, setGerandoCheckout] = useState(false);
  const [erroCheckout, setErroCheckout] = useState<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMostrarDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const termo = buscaEmpresa.trim();
    if (termo.length < 3) {
      setSugestoes([]);
      setMostrarDropdown(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/empresas/busca?q=${encodeURIComponent(termo)}`);
        if (res.ok) {
          const data = await res.json();
          setSugestoes(data.empresas || []);
          setMostrarDropdown((data.empresas || []).length > 0);
        }
      } catch {
        // Falha silenciosa na busca auxiliar
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [buscaEmpresa]);

  const selecionarOpcao = (stepId: QuizStep['id'], value: string) => {
    setRespostas((prev) => ({ ...prev, [stepId]: value }));
    setTimeout(() => {
      setEtapa((prev) => Math.min(6, prev + 1));
    }, 180);
  };

  const calcularScoreFinal = () => {
    let nota = 100;
    const pontos: string[] = [];

    if (respostas.temPgr === 'nao_possui') {
      nota -= 26;
      pontos.push('Ausência de PGR (NR-01)');
    } else if (respostas.temPgr === 'vencido') {
      nota -= 16;
      pontos.push('PGR Vencido / Desatualizado');
    } else if (respostas.temPgr === 'nao_sei') {
      nota -= 12;
      pontos.push('PGR Não Comprovado');
    }

    if (respostas.temPcmso === 'nao_possui') {
      nota -= 22;
      pontos.push('Ausência de PCMSO (NR-07)');
    } else if (respostas.temPcmso === 'vencido') {
      nota -= 14;
      pontos.push('PCMSO Vencido');
    } else if (respostas.temPcmso === 'nao_sei') {
      nota -= 10;
      pontos.push('PCMSO Não Comprovado');
    }

    if (respostas.temAso === 'nao_realiza') {
      nota -= 18;
      pontos.push('Exames Ocupacionais (ASO) Não Realizados');
    } else if (respostas.temAso === 'parcial') {
      nota -= 10;
      pontos.push('Exames Periódicos (ASO) em Atraso');
    }

    if (respostas.enviaEsocial === 'nunca_enviou') {
      nota -= 22;
      pontos.push('eSocial SST Nunca Transmitido');
    } else if (respostas.enviaEsocial === 'pendente') {
      nota -= 14;
      pontos.push('eSocial SST Pendente de Regularização');
    }

    if (respostas.ltcatEHistorico === 'sem_ltcat') {
      nota -= 10;
      pontos.push('Ausência de LTCAT / Laudo de Riscos');
    } else if (respostas.ltcatEHistorico === 'com_historico') {
      nota -= 18;
      pontos.push('Ausência de LTCAT + Histórico de Fiscalização/Acidente');
    }

    const risco = empresaSelecionada?.grau_risco || 2;
    if (risco >= 3 && (respostas.temPgr !== 'vigente' || respostas.temPcmso !== 'vigente')) {
      nota -= 6;
      pontos.push(`Grau de Risco Elevado (NR-4 Risco ${risco})`);
    }

    return {
      score: Math.max(18, Math.min(98, Math.round(nota))),
      pontos,
    };
  };

  const handleFinalizarQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    setErroForm(null);

    if (!nomeLead.trim()) {
      setErroForm('Informe seu nome completo para gerar o resultado.');
      return;
    }

    const cleanPhone = whatsappLead.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setErroForm('Informe um WhatsApp válido com DDD (ex: 11 99999-9999).');
      return;
    }

    const emailLimpo = emailLead.trim();
    if (!emailLimpo || !emailLimpo.includes('@') || !emailLimpo.includes('.')) {
      setErroForm('Informe um e-mail válido para receber a análise.');
      return;
    }

    setEtapa(7);

    // Envia captação do lead em segundo plano
    fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome: nomeLead.trim(),
        telefone: whatsappLead,
        email: emailLimpo,
        cnpj: empresaSelecionada?.cnpj,
        canal: 'quiz_subdominio',
        primeira_intencao: 'score_sst_quiz',
      }),
    }).catch((err) => console.warn('Registro de lead quiz:', err));

    await new Promise((resolve) => setTimeout(resolve, 900));

    const resultado = calcularScoreFinal();
    setScoreCalculado(resultado.score);
    setPontosCriticos(resultado.pontos);
    setEtapa(8);
  };

  const handleContratarDiagnostico = async () => {
    setErroCheckout(null);
    setGerandoCheckout(true);

    try {
      const temLtcat = respostas.ltcatEHistorico === 'ok' ? 'vigente' : 'nao_possui';
      const teveAcidenteOuFiscalizacao = respostas.ltcatEHistorico === 'com_historico' ? 'sim' : 'nao';

      const res = await fetch('/api/pagamento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plano: 'completo',
          empresa: empresaSelecionada?.razao_social || buscaEmpresa || nomeLead,
          cnpj: empresaSelecionada?.cnpj,
          cidade: empresaSelecionada?.cidade,
          uf: empresaSelecionada?.uf,
          cnae_descricao: empresaSelecionada?.cnae_descricao,
          score: scoreCalculado,
          respostas_questionario: {
            temPgr: respostas.temPgr,
            temPcmso: respostas.temPcmso,
            temLtcat,
            temAso: respostas.temAso,
            enviaEsocial: respostas.enviaEsocial,
            qtdColaboradores: respostas.qtdColaboradores,
            teveAcidenteOuFiscalizacao,
          },
          whatsapp: whatsappLead,
          nome: nomeLead.trim(),
          email: emailLead.trim(),
          metodo: 'pix',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (data.token_ficha) {
        window.location.href = `/ficha/${data.token_ficha}/pagamento`;
        return;
      }
      if (data.checkout_url) {
        window.location.href = data.checkout_url;
        return;
      }

      throw new Error(data.erro || 'Não foi possível iniciar o checkout agora.');
    } catch (err: any) {
      setErroCheckout(err.message || 'Erro ao gerar link de diagnóstico. Tente novamente.');
    } finally {
      setGerandoCheckout(false);
    }
  };

  const totalEtapasVisuais = 7;
  const progressoPercent = etapa <= 6 ? Math.round(((etapa + 1) / totalEtapasVisuais) * 100) : 100;
  const currentStep = etapa < QUIZ_STEPS.length ? QUIZ_STEPS[etapa] : null;

  return (
    <div className="min-h-screen bg-[#f1f4f7] text-[#0a1317] flex flex-col">
      {/* Header minimalista */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#dee3e9]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-cet.png" alt="CET" className="w-9 h-9 rounded-xl object-contain" />
            <div>
              <span className="block text-sm font-bold text-[#0a1317] leading-tight">
                CET Diagnóstico SST
              </span>
              <span className="block text-[11px] text-[#5d6c7b]">
                Quiz Rápido de Conformidade
              </span>
            </div>
          </div>

          <Link
            href="https://cetdiagnostico.com.br"
            className="text-xs font-semibold text-[#5d6c7b] hover:text-[#0064e0] transition"
          >
            Site oficial →
          </Link>
        </div>

        {/* Barra de progresso */}
        {etapa <= 6 && (
          <div className="w-full h-1.5 bg-[#dee3e9]">
            <div
              className="h-full bg-[#0064e0] transition-all duration-300 ease-out"
              style={{ width: `${progressoPercent}%` }}
            />
          </div>
        )}
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* ETAPAS 0..5: PERGUNTAS COM IMAGEM */}
        {currentStep && (
          <div className="space-y-6">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5d6c7b]">
              <span>
                Pergunta {etapa + 1} de {QUIZ_STEPS.length}
              </span>
              <span>{progressoPercent}% concluído</span>
            </div>

            <QuizStepHeroImage stepIndex={etapa} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentStep.options.map((opt) => {
                const selected = respostas[currentStep.id] === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => selecionarOpcao(currentStep.id, opt.value)}
                    className={`group text-left bg-white rounded-2xl p-4 border-2 transition-all cursor-pointer hover:shadow-md ${
                      selected
                        ? 'border-[#0064e0] ring-2 ring-[#0064e0]/15 shadow-sm'
                        : 'border-[#dee3e9] hover:border-[#0064e0]/50'
                    }`}
                  >
                    <div className="mb-3 overflow-hidden rounded-xl">
                      <QuizOptionImage
                        type={opt.illustration}
                        className="w-full h-28 object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-sm sm:text-base text-[#0a1317] group-hover:text-[#0064e0] transition">
                          {opt.label}
                        </div>
                        <p className="text-xs text-[#5d6c7b] mt-0.5 leading-relaxed">
                          {opt.subtitle}
                        </p>
                      </div>
                      <span
                        className={`mt-0.5 shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${
                          selected
                            ? 'border-[#0064e0] bg-[#0064e0]'
                            : 'border-[#ced0d4] group-hover:border-[#0064e0]'
                        }`}
                      >
                        {selected && <span className="w-2 h-2 rounded-full bg-white" />}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {etapa > 0 && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setEtapa((prev) => Math.max(0, prev - 1))}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5d6c7b] hover:text-[#0a1317] transition cursor-pointer"
                >
                  ← Voltar para pergunta anterior
                </button>
              </div>
            )}
          </div>
        )}

        {/* ETAPA 6: CAPTAÇÃO DE LEAD PARA LIBERAR SCORE */}
        {etapa === 6 && (
          <div className="bg-white rounded-[28px] border border-[#dee3e9] p-6 sm:p-8 shadow-xs space-y-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold uppercase tracking-wider">
                Respostas registradas • Último passo
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0a1317] tracking-tight">
                Onde devemos liberar o seu Score SST?
              </h1>
              <p className="text-sm text-[#5d6c7b] leading-relaxed">
                Preencha seus dados abaixo para calcular imediatamente sua nota de conformidade com as NRs e o eSocial.
              </p>
            </div>

            <form onSubmit={handleFinalizarQuiz} className="space-y-4">
              {/* Busca opcional da empresa */}
              <div className="relative" ref={dropdownRef}>
                <label className="block text-xs font-bold text-[#1c1e21] uppercase tracking-wider mb-1.5">
                  Empresa ou CNPJ (opcional)
                </label>
                <input
                  type="text"
                  value={buscaEmpresa}
                  onChange={(e) => {
                    setBuscaEmpresa(e.target.value);
                    setEmpresaSelecionada(null);
                  }}
                  placeholder="Digite o nome ou CNPJ da sua empresa..."
                  className="w-full rounded-xl border border-[#ced0d4] bg-[#f8fafc] px-4 py-3 text-sm text-[#0a1317] focus:border-[#0064e0] focus:bg-white focus:outline-none"
                />

                {mostrarDropdown && sugestoes.length > 0 && (
                  <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#dee3e9] rounded-xl shadow-lg max-h-56 overflow-y-auto z-20">
                    {sugestoes.map((emp) => (
                      <button
                        key={emp.cnpj}
                        type="button"
                        onClick={() => {
                          setEmpresaSelecionada(emp);
                          setBuscaEmpresa(emp.razao_social);
                          setMostrarDropdown(false);
                        }}
                        className="w-full text-left px-4 py-2.5 hover:bg-[#f1f4f7] border-b border-[#f1f4f7] last:border-0"
                      >
                        <div className="text-sm font-bold text-[#0a1317]">{emp.razao_social}</div>
                        <div className="text-xs text-[#5d6c7b]">
                          CNPJ {emp.cnpj} • {emp.cidade}/{emp.uf}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1c1e21] uppercase tracking-wider mb-1.5">
                  Seu Nome Completo *
                </label>
                <input
                  type="text"
                  required
                  value={nomeLead}
                  onChange={(e) => setNomeLead(e.target.value)}
                  placeholder="Ex: João Silva"
                  className="w-full rounded-xl border border-[#ced0d4] bg-[#f8fafc] px-4 py-3 text-sm text-[#0a1317] focus:border-[#0064e0] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1c1e21] uppercase tracking-wider mb-1.5">
                    WhatsApp com DDD *
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsappLead}
                    onChange={(e) => setWhatsappLead(formatarTelefoneInput(e.target.value))}
                    placeholder="(11) 99999-9999"
                    className="w-full rounded-xl border border-[#ced0d4] bg-[#f8fafc] px-4 py-3 text-sm text-[#0a1317] focus:border-[#0064e0] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1c1e21] uppercase tracking-wider mb-1.5">
                    E-mail Corporativo *
                  </label>
                  <input
                    type="email"
                    required
                    value={emailLead}
                    onChange={(e) => setEmailLead(e.target.value)}
                    placeholder="contato@suaempresa.com.br"
                    className="w-full rounded-xl border border-[#ced0d4] bg-[#f8fafc] px-4 py-3 text-sm text-[#0a1317] focus:border-[#0064e0] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {erroForm && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700">
                  {erroForm}
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setEtapa(5)}
                  className="text-sm font-semibold text-[#5d6c7b] hover:text-[#0a1317] cursor-pointer"
                >
                  ← Voltar
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0064e0] hover:bg-[#0457cb] text-white font-bold px-8 py-4 rounded-full text-sm sm:text-base shadow-md transition cursor-pointer"
                >
                  <span>Ver Meu Score SST Agora</span>
                  <span>→</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ETAPA 7: ANALISANDO */}
        {etapa === 7 && (
          <div className="bg-white rounded-[28px] border border-[#dee3e9] p-10 text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full border-4 border-[#dee3e9] border-t-[#0064e0] animate-spin" />
            <h2 className="text-xl font-bold text-[#0a1317]">
              Calculando seu Índice de Conformidade SST...
            </h2>
            <p className="text-sm text-[#5d6c7b]">
              Cruzando respostas com as exigências das NRs (NR-01, NR-07) e eventos do eSocial.
            </p>
          </div>
        )}

        {/* ETAPA 8: RESULTADO SCORE SST */}
        {etapa === 8 && (
          <div className="space-y-4">
            {erroCheckout && (
              <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700">
                {erroCheckout}
              </div>
            )}

            <SstScoreGauge
              score={scoreCalculado}
              empresaNome={empresaSelecionada?.razao_social || buscaEmpresa || nomeLead}
              cnpj={empresaSelecionada?.cnpj}
              pontosCriticos={pontosCriticos}
              onEditarRespostas={() => setEtapa(0)}
              onContratarDiagnostico={handleContratarDiagnostico}
            />

            {gerandoCheckout && (
              <div className="text-center text-xs font-semibold text-[#0064e0]">
                Gerando seu ambiente seguro de pagamento...
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
