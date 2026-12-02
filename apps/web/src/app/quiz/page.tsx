'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Store,
  HardHat,
  Stethoscope,
  Users,
  CheckCircle2,
  Clock,
  AlertCircle,
  HelpCircle,
  FileCheck2,
  HeartPulse,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SstScoreGauge } from '@/components/sst-score-gauge';

interface VisualOption {
  value: string;
  label: string;
  subtitle?: string;
  icon: React.ReactNode;
  iconBg?: string;
}

interface QuizStep {
  id: 'perfilEmpresa' | 'qtdColaboradores' | 'temPgr' | 'temPcmso' | 'temAso' | 'enviaEsocial';
  layout: 'grid-photo' | 'list-icon';
  titleBefore: string;
  titleHighlight: string;
  subtitle: string;
  options: VisualOption[];
}

const QUIZ_STEPS: QuizStep[] = [
  {
    id: 'perfilEmpresa',
    layout: 'grid-photo',
    titleBefore: 'Descubra o risco de multa na sua empresa',
    titleHighlight: 'AGORA!',
    subtitle: 'Selecione o perfil do seu negócio para continuar.',
    options: [
      {
        value: 'escritorio',
        label: 'Escritório',
        icon: <Building2 className="w-12 h-12 text-white drop-shadow-xs" strokeWidth={1.7} />,
      },
      {
        value: 'comercio',
        label: 'Comércio',
        icon: <Store className="w-12 h-12 text-white drop-shadow-xs" strokeWidth={1.7} />,
      },
      {
        value: 'industria',
        label: 'Obra / Indústria',
        icon: <HardHat className="w-12 h-12 text-white drop-shadow-xs" strokeWidth={1.7} />,
      },
      {
        value: 'saude',
        label: 'Clínica / Saúde',
        icon: <Stethoscope className="w-12 h-12 text-white drop-shadow-xs" strokeWidth={1.7} />,
      },
    ],
  },
  {
    id: 'qtdColaboradores',
    layout: 'grid-photo',
    titleBefore: 'Quantas pessoas trabalham com você',
    titleHighlight: 'hoje?',
    subtitle: 'Toque no tamanho da sua equipe para avançar.',
    options: [
      {
        value: '1_5',
        label: '1 a 5 pessoas',
        icon: <Users className="w-11 h-11 text-white" strokeWidth={1.7} />,
      },
      {
        value: '6_20',
        label: '6 a 20 pessoas',
        icon: <Users className="w-12 h-12 text-white" strokeWidth={1.8} />,
      },
      {
        value: '21_50',
        label: '21 a 50 pessoas',
        icon: <Building2 className="w-11 h-11 text-white" strokeWidth={1.7} />,
      },
      {
        value: '50_plus',
        label: 'Mais de 50',
        icon: <Building2 className="w-12 h-12 text-white" strokeWidth={1.8} />,
      },
    ],
  },
  {
    id: 'temPgr',
    layout: 'list-icon',
    titleBefore: 'Sua empresa já tem o',
    titleHighlight: 'PGR (NR-01)?',
    subtitle: 'É o programa obrigatório de gerenciamento de riscos.',
    options: [
      {
        value: 'vigente',
        label: 'Sim, está em dia',
        subtitle: 'Documento vigente e atualizado',
        icon: <CheckCircle2 className="w-6 h-6 text-emerald-600" />,
        iconBg: 'bg-emerald-50',
      },
      {
        value: 'vencido',
        label: 'Temos, mas venceu',
        subtitle: 'Precisa de renovação anual',
        icon: <Clock className="w-6 h-6 text-amber-600" />,
        iconBg: 'bg-amber-50',
      },
      {
        value: 'nao_possui',
        label: 'Ainda não temos',
        subtitle: 'Nunca foi feito para a empresa',
        icon: <AlertCircle className="w-6 h-6 text-rose-600" />,
        iconBg: 'bg-rose-50',
      },
      {
        value: 'nao_sei',
        label: 'Não sei informar',
        subtitle: 'Não tenho certeza se está ativo',
        icon: <HelpCircle className="w-6 h-6 text-[#1d64f2]" />,
        iconBg: 'bg-blue-50',
      },
    ],
  },
  {
    id: 'temPcmso',
    layout: 'list-icon',
    titleBefore: 'E o',
    titleHighlight: 'PCMSO (NR-07)?',
    subtitle: 'Programa médico obrigatório para empresas com funcionários.',
    options: [
      {
        value: 'vigente',
        label: 'Sim, assinado por médico',
        subtitle: 'Em dia e dentro da validade',
        icon: <FileCheck2 className="w-6 h-6 text-emerald-600" />,
        iconBg: 'bg-emerald-50',
      },
      {
        value: 'vencido',
        label: 'Está vencido',
        subtitle: 'Passou do prazo de 12 meses',
        icon: <Clock className="w-6 h-6 text-amber-600" />,
        iconBg: 'bg-amber-50',
      },
      {
        value: 'nao_possui',
        label: 'Não possuímos PCMSO',
        subtitle: 'Sem programa médico ativo',
        icon: <AlertCircle className="w-6 h-6 text-rose-600" />,
        iconBg: 'bg-rose-50',
      },
      {
        value: 'nao_sei',
        label: 'Não sei dizer',
        subtitle: 'Preciso confirmar com a contabilidade',
        icon: <HelpCircle className="w-6 h-6 text-[#1d64f2]" />,
        iconBg: 'bg-blue-50',
      },
    ],
  },
  {
    id: 'temAso',
    layout: 'list-icon',
    titleBefore: 'Os exames médicos (ASO) estão',
    titleHighlight: 'em dia?',
    subtitle: 'Admissionais, periódicos e demissionais da equipe.',
    options: [
      {
        value: 'em_dia',
        label: 'Sim, todos em dia',
        subtitle: 'Equipe 100% acompanhada',
        icon: <HeartPulse className="w-6 h-6 text-emerald-600" />,
        iconBg: 'bg-emerald-50',
      },
      {
        value: 'parcial',
        label: 'Fazemos só às vezes',
        subtitle: 'Alguns periódicos estão atrasados',
        icon: <Clock className="w-6 h-6 text-amber-600" />,
        iconBg: 'bg-amber-50',
      },
      {
        value: 'nao_realiza',
        label: 'Não realizamos exames',
        subtitle: 'Ainda não temos controle clínico',
        icon: <AlertCircle className="w-6 h-6 text-rose-600" />,
        iconBg: 'bg-rose-50',
      },
    ],
  },
  {
    id: 'enviaEsocial',
    layout: 'list-icon',
    titleBefore: 'Vocês enviam os eventos ao',
    titleHighlight: 'eSocial?',
    subtitle: 'Transmissão mensal obrigatória (S-2210, S-2220 e S-2240).',
    options: [
      {
        value: 'transmite',
        label: 'Sim, tudo transmitido',
        subtitle: 'Envios em dia sem pendências',
        icon: <Send className="w-6 h-6 text-emerald-600" />,
        iconBg: 'bg-emerald-50',
      },
      {
        value: 'pendente',
        label: 'Temos pendências',
        subtitle: 'Envio parcial ou com erros',
        icon: <Clock className="w-6 h-6 text-amber-600" />,
        iconBg: 'bg-amber-50',
      },
      {
        value: 'nunca_enviou',
        label: 'Nunca enviamos',
        subtitle: 'Empresa ainda não transmite SST',
        icon: <AlertCircle className="w-6 h-6 text-rose-600" />,
        iconBg: 'bg-rose-50',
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

function formatarCpfCnpj(val: string) {
  const digitos = val.replace(/\D/g, '').slice(0, 14);
  if (digitos.length <= 11) {
    if (digitos.length <= 3) return digitos;
    if (digitos.length <= 6) return `${digitos.slice(0, 3)}.${digitos.slice(3)}`;
    if (digitos.length <= 9) return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6)}`;
    return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6, 9)}-${digitos.slice(9)}`;
  }
  return digitos
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2');
}

export default function QuizSstPage() {
  const [etapa, setEtapa] = useState<number>(0); // 0..5 = perguntas, 6 = nome/whats, 7 = loading, 8 = score
  const [respostas, setRespostas] = useState({
    perfilEmpresa: '',
    qtdColaboradores: '' as '' | '1_5' | '6_20' | '21_50' | '50_plus',
    temPgr: '' as '' | 'vigente' | 'vencido' | 'nao_possui' | 'nao_sei',
    temPcmso: '' as '' | 'vigente' | 'vencido' | 'nao_possui' | 'nao_sei',
    temAso: '' as '' | 'em_dia' | 'parcial' | 'nao_realiza',
    enviaEsocial: '' as '' | 'transmite' | 'pendente' | 'nunca_enviou',
  });

  const [nomeLead, setNomeLead] = useState('');
  const [whatsappLead, setWhatsappLead] = useState('');
  const [erroForm, setErroForm] = useState<string | null>(null);

  const [scoreCalculado, setScoreCalculado] = useState<number>(0);
  const [pontosCriticos, setPontosCriticos] = useState<string[]>([]);
  const [modalCheckoutAberto, setModalCheckoutAberto] = useState(false);
  const [docPagador, setDocPagador] = useState('');
  const [gerandoCheckout, setGerandoCheckout] = useState(false);
  const [erroCheckout, setErroCheckout] = useState<string | null>(null);
  const [pixQrCode, setPixQrCode] = useState('');
  const [pixCopiaCola, setPixCopiaCola] = useState('');
  const [copiado, setCopiado] = useState(false);
  const [pagamentoConcluido, setPagamentoConcluido] = useState(false);
  const [metodoPagamento, setMetodoPagamento] = useState<'pix' | 'cartao'>('pix');
  const [emailLead, setEmailLead] = useState('');
  const [tokenFicha, setTokenFicha] = useState<string | null>(null);
  const pollingRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
    };
  }, []);

  const selecionarOpcao = (stepId: QuizStep['id'], value: string) => {
    setRespostas((prev) => ({ ...prev, [stepId]: value }));
    setTimeout(() => {
      setEtapa((prev) => Math.min(6, prev + 1));
    }, 220);
  };

  const calcularScoreFinal = () => {
    let nota = 100;
    const pontos: string[] = [];

    if (respostas.temPgr === 'nao_possui') {
      nota -= 28;
      pontos.push('Ausência de PGR (NR-01)');
    } else if (respostas.temPgr === 'vencido') {
      nota -= 18;
      pontos.push('PGR Vencido / Desatualizado');
    } else if (respostas.temPgr === 'nao_sei') {
      nota -= 14;
      pontos.push('PGR Não Comprovado');
    }

    if (respostas.temPcmso === 'nao_possui') {
      nota -= 24;
      pontos.push('Ausência de PCMSO (NR-07)');
    } else if (respostas.temPcmso === 'vencido') {
      nota -= 15;
      pontos.push('PCMSO Vencido');
    } else if (respostas.temPcmso === 'nao_sei') {
      nota -= 12;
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

    if (respostas.perfilEmpresa === 'industria' && (respostas.temPgr !== 'vigente' || respostas.temPcmso !== 'vigente')) {
      nota -= 6;
      pontos.push('Setor com Grau de Risco Elevado');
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
      setErroForm('Digite seu nome para ver o resultado.');
      return;
    }

    const cleanPhone = whatsappLead.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setErroForm('Digite um WhatsApp válido com DDD.');
      return;
    }

    if (!emailLead.trim() || !emailLead.includes('@') || !emailLead.includes('.')) {
      setErroForm('Digite um e-mail válido para receber o resultado.');
      return;
    }

    setEtapa(7);

    fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome: nomeLead.trim(),
        telefone: whatsappLead,
        email: emailLead.trim(),
        canal: 'quiz_web',
        primeira_intencao: 'score_sst_quiz',
      }),
    }).catch((err) => console.warn('Registro de lead quiz:', err));

    await new Promise((resolve) => setTimeout(resolve, 1100));

    const resultado = calcularScoreFinal();
    setScoreCalculado(resultado.score);
    setPontosCriticos(resultado.pontos);
    setEtapa(8);
  };

  const handleAbrirCheckout = () => {
    const cleanPhone = whatsappLead.replace(/\D/g, '');
    if (!nomeLead.trim() || cleanPhone.length < 10 || !emailLead.trim()) {
      setErroForm('Preencha seu nome, WhatsApp e e-mail antes de prosseguir para o pagamento.');
      setEtapa(6);
      return;
    }
    setErroCheckout(null);
    setModalCheckoutAberto(true);
  };

  const iniciarPollingPagamento = (pedidoId: string, tokenFallback?: string) => {
    if (pollingRef.current) clearInterval(pollingRef.current);
    pollingRef.current = setInterval(async () => {
      try {
        const res = await fetch(`/api/pagamento?pedido_id=${pedidoId}`);
        if (res.ok) {
          const data = await res.json();
          if (data.pago) {
            setPagamentoConcluido(true);
            if (pollingRef.current) clearInterval(pollingRef.current);
            const finalToken = data.token_ficha || tokenFallback;
            if (finalToken) {
              setTokenFicha(finalToken);
              setTimeout(() => {
                window.location.href = `/ficha/${finalToken}`;
              }, 1200);
            }
          }
        }
      } catch {
        // Ignora falha transitória de polling
      }
    }, 3500);
  };

  const handleGerarPix = async (e: React.FormEvent) => {
    e.preventDefault();
    setErroCheckout(null);

    const cleanDoc = docPagador.replace(/\D/g, '');
    if (cleanDoc.length !== 11 && cleanDoc.length !== 14) {
      setErroCheckout('Informe um CPF (11 dígitos) ou CNPJ (14 dígitos) válido para gerar o PIX.');
      return;
    }

    setGerandoCheckout(true);

    try {
      const res = await fetch('/api/pagamento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plano: 'completo',
          empresa: nomeLead.trim(),
          cnpj: cleanDoc.length === 14 ? cleanDoc : undefined,
          documento: cleanDoc,
          score: scoreCalculado,
          respostas_questionario: {
            temPgr: respostas.temPgr,
            temPcmso: respostas.temPcmso,
            temLtcat: 'nao_possui',
            temAso: respostas.temAso,
            enviaEsocial: respostas.enviaEsocial,
            qtdColaboradores: respostas.qtdColaboradores,
            teveAcidenteOuFiscalizacao: 'nao',
          },
          whatsapp: whatsappLead,
          nome: nomeLead.trim(),
          metodo: metodoPagamento,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.erro || 'Não foi possível gerar o PIX. Verifique o CPF/CNPJ informado.');
      }

      if (data.token_ficha) setTokenFicha(data.token_ficha);

      if (data.pago && data.token_ficha) {
        setPagamentoConcluido(true);
        window.location.href = `/ficha/${data.token_ficha}`;
        return;
      }

      if (data.pix_copia_cola || data.pix_qr_code) {
        setPixCopiaCola(data.pix_copia_cola || '');
        setPixQrCode(data.pix_qr_code || '');
        if (data.pedido_id) {
          iniciarPollingPagamento(data.pedido_id, data.token_ficha);
        }
        return;
      }

      if (metodoPagamento === 'cartao' && data.checkout_url) {
        if (data.pedido_id) {
          iniciarPollingPagamento(data.pedido_id, data.token_ficha);
        }
        window.location.href = data.checkout_url;
        return;
      }

      if (data.token_ficha) {
        window.location.href = `/ficha/${data.token_ficha}/pagamento`;
        return;
      }

      throw new Error('Não foi possível iniciar o checkout agora.');
    } catch (err: any) {
      setErroCheckout(err.message || 'Erro ao gerar PIX.');
    } finally {
      setGerandoCheckout(false);
    }
  };

  const totalEtapas = 7;
  const progresso = etapa <= 6 ? Math.round(((etapa + 1) / totalEtapas) * 100) : 100;
  const currentStep = etapa < QUIZ_STEPS.length ? QUIZ_STEPS[etapa] : null;

  return (
    <div className="min-h-screen bg-white text-[#0a1317] flex flex-col">
      {/* Topo estilo funil mobile-first */}
      <div className="w-full max-w-md mx-auto px-5 pt-5 pb-2">
        <div className="flex items-center gap-3">
          {etapa > 0 && etapa <= 6 ? (
            <button
              type="button"
              onClick={() => setEtapa((prev) => Math.max(0, prev - 1))}
              className="p-1.5 -ml-1.5 rounded-full text-slate-600 hover:bg-slate-100 transition cursor-pointer"
              aria-label="Voltar"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : (
            <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-cet.png" alt="CET" className="w-full h-full object-contain" />
            </div>
          )}

          {etapa <= 6 && (
            <div className="flex-1 h-2 bg-[#e8eef7] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1d64f2] rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progresso}%` }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Conteúdo central */}
      <main className={`flex-1 w-full mx-auto px-5 py-4 ${etapa === 8 ? 'max-w-3xl' : 'max-w-md'}`}>
        {/* PERGUNTAS 0..5 */}
        {currentStep && (
          <div className="space-y-6">
            {/* Pill verde amigável */}
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-1.5 bg-[#e6f9ef] text-[#0d9456] px-4 py-1.5 rounded-full text-xs font-semibold">
                <span>⏳</span>
                <span>O questionário leva menos de 1 minuto.</span>
              </span>
            </div>

            {/* Título com destaque azul */}
            <div className="text-center space-y-2">
              <h1 className="text-[26px] sm:text-[28px] font-extrabold text-[#0a1317] leading-tight tracking-tight">
                {currentStep.titleBefore}{' '}
                <span className="text-[#1d64f2]">{currentStep.titleHighlight}</span>
              </h1>
              <p className="text-sm text-slate-500">{currentStep.subtitle}</p>
            </div>

            {/* Layout 2 colunas com card azul (igual à referência) */}
            {currentStep.layout === 'grid-photo' && (
              <div className="grid grid-cols-2 gap-3.5">
                {currentStep.options.map((opt) => {
                  const selected = respostas[currentStep.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => selecionarOpcao(currentStep.id, opt.value)}
                      className={`group rounded-2xl overflow-hidden border-2 transition-all cursor-pointer flex flex-col shadow-xs hover:shadow-md ${
                        selected
                          ? 'border-[#0a1317] ring-2 ring-[#1d64f2]/30 scale-[1.01]'
                          : 'border-transparent hover:border-[#1d64f2]/60'
                      }`}
                    >
                      {/* Área visual superior */}
                      <div className="w-full h-32 bg-gradient-to-b from-[#4f8df9] to-[#2563eb] flex items-center justify-center relative overflow-hidden">
                        <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-white/10" />
                        <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-white/10" />
                        <div className="w-20 h-20 rounded-2xl bg-white/15 backdrop-blur-xs border border-white/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                          {opt.icon}
                        </div>
                      </div>

                      {/* Barra inferior azul com radio */}
                      <div className="w-full bg-[#1d64f2] text-white px-3 py-3 flex items-center gap-2 text-left">
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            selected ? 'border-white bg-white/20' : 'border-white/75'
                          }`}
                        >
                          {selected && <span className="w-2 h-2 rounded-full bg-white" />}
                        </span>
                        <span className="text-xs sm:text-sm font-bold leading-tight truncate">
                          {opt.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Layout lista com ícones amigáveis */}
            {currentStep.layout === 'list-icon' && (
              <div className="space-y-3">
                {currentStep.options.map((opt) => {
                  const selected = respostas[currentStep.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => selecionarOpcao(currentStep.id, opt.value)}
                      className={`w-full text-left rounded-2xl border-2 p-3.5 flex items-center gap-3.5 transition-all cursor-pointer ${
                        selected
                          ? 'border-[#1d64f2] bg-[#f4f8ff] shadow-xs'
                          : 'border-slate-200 bg-white hover:border-[#1d64f2]/60 hover:bg-slate-50/70'
                      }`}
                    >
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                          opt.iconBg || 'bg-blue-50'
                        }`}
                      >
                        {opt.icon}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm sm:text-base text-[#0a1317] leading-snug">
                          {opt.label}
                        </div>
                        {opt.subtitle && (
                          <div className="text-xs text-slate-500 mt-0.5">{opt.subtitle}</div>
                        )}
                      </div>

                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          selected ? 'border-[#1d64f2] bg-[#1d64f2]' : 'border-slate-300'
                        }`}
                      >
                        {selected && <span className="w-2 h-2 rounded-full bg-white" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Botão Continuar azul full-width (só habilita após selecionar uma opção) */}
            <button
              type="button"
              disabled={!respostas[currentStep.id]}
              onClick={() => {
                if (!respostas[currentStep.id]) return;
                setEtapa((prev) => Math.min(6, prev + 1));
              }}
              className="w-full bg-[#1d64f2] hover:bg-[#1554d6] active:scale-[0.99] text-white font-bold py-4 rounded-xl text-sm sm:text-base shadow-sm transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#1d64f2]"
            >
              Continuar
            </button>
          </div>
        )}

        {/* ETAPA 6: CAPTAÇÃO ULTRA-SIMPLES (NOME + WHATSAPP) */}
        {etapa === 6 && (
          <div className="space-y-6 pt-2">
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-1.5 bg-[#e6f9ef] text-[#0d9456] px-4 py-1.5 rounded-full text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Último passo para liberar sua nota</span>
              </span>
            </div>

            <div className="text-center space-y-2">
              <h1 className="text-[26px] sm:text-[28px] font-extrabold text-[#0a1317] leading-tight tracking-tight">
                Para onde enviamos o seu{' '}
                <span className="text-[#1d64f2]">Score SST?</span>
              </h1>
              <p className="text-sm text-slate-500">
                Preencha abaixo e veja o resultado na hora.
              </p>
            </div>

            <form onSubmit={handleFinalizarQuiz} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  Seu Nome
                </label>
                <input
                  type="text"
                  required
                  value={nomeLead}
                  onChange={(e) => setNomeLead(e.target.value)}
                  placeholder="Ex: João Silva"
                  className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3.5 text-base text-[#0a1317] focus:border-[#1d64f2] focus:bg-white focus:outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  Seu WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  value={whatsappLead}
                  onChange={(e) => setWhatsappLead(formatarTelefoneInput(e.target.value))}
                  placeholder="(11) 99999-9999"
                  className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3.5 text-base text-[#0a1317] focus:border-[#1d64f2] focus:bg-white focus:outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  Seu E-mail
                </label>
                <input
                  type="email"
                  required
                  value={emailLead}
                  onChange={(e) => setEmailLead(e.target.value)}
                  placeholder="seuemail@empresa.com.br"
                  className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3.5 text-base text-[#0a1317] focus:border-[#1d64f2] focus:bg-white focus:outline-none transition"
                />
              </div>

              {erroForm && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-semibold text-rose-700">
                  {erroForm}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#1d64f2] hover:bg-[#1554d6] text-white font-bold py-4 rounded-xl text-base shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Ver Meu Score Agora</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Seus dados estão protegidos conforme a LGPD.</span>
              </p>
            </form>
          </div>
        )}

        {/* ETAPA 7: LOADING ANIMADO */}
        {etapa === 7 && (
          <div className="py-16 text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-full border-4 border-[#e8eef7] border-t-[#1d64f2] animate-spin" />
            <div className="space-y-1.5">
              <h2 className="text-xl font-extrabold text-[#0a1317]">
                Calculando seu Score SST...
              </h2>
              <p className="text-sm text-slate-500">
                Analisando NRs obrigatórias e risco de autuação no eSocial.
              </p>
            </div>
          </div>
        )}

        {/* ETAPA 8: RESULTADO SCORE SST */}
        {etapa === 8 && (
          <div className="space-y-4">
            {erroCheckout && (
              <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-semibold text-rose-700">
                {erroCheckout}
              </div>
            )}

            <SstScoreGauge
              score={scoreCalculado}
              empresaNome={nomeLead.trim()}
              pontosCriticos={pontosCriticos}
              onEditarRespostas={() => setEtapa(0)}
              onContratarDiagnostico={handleAbrirCheckout}
            />
          </div>
        )}
      </main>

      {/* MODAL PIX R$ 19,90 (CPF/CNPJ EXIGIDO PELO BANCO CENTRAL / ASAAS) */}
      {modalCheckoutAberto && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 relative">
            <button
              type="button"
              onClick={() => setModalCheckoutAberto(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-sm flex items-center justify-center cursor-pointer"
              aria-label="Fechar"
            >
              ✕
            </button>

            <div className="space-y-1 pr-6">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#1d64f2] bg-blue-50 px-2.5 py-0.5 rounded-full">
                Diagnóstico Completo • R$ 19,90
              </span>
              <h3 className="text-xl font-black text-[#0a1317]">
                {pagamentoConcluido
                  ? 'Pagamento Confirmado!'
                  : pixCopiaCola
                  ? 'Escaneie ou copie o PIX'
                  : 'Informe seu CPF ou CNPJ'}
              </h3>
              <p className="text-xs text-slate-500">
                {pagamentoConcluido
                  ? 'Redirecionando para o seu diagnóstico...'
                  : pixCopiaCola
                  ? 'Após o pagamento, a liberação acontece automaticamente em segundos.'
                  : 'O Banco Central exige CPF ou CNPJ do pagador para emitir a cobrança PIX oficial.'}
              </p>
            </div>

            {pagamentoConcluido ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center space-y-2">
                <div className="text-3xl">✅</div>
                <p className="text-sm font-bold text-emerald-800">PIX aprovado com sucesso!</p>
                {tokenFicha && (
                  <a
                    href={`/ficha/${tokenFicha}`}
                    className="inline-block mt-2 bg-emerald-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl"
                  >
                    Acessar Diagnóstico Agora →
                  </a>
                )}
              </div>
            ) : pixCopiaCola ? (
              <div className="space-y-4">
                {pixQrCode && (
                  <div className="flex justify-center bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pixQrCode.startsWith('data:') ? pixQrCode : `data:image/png;base64,${pixQrCode}`}
                      alt="QR Code PIX"
                      className="w-48 h-48 object-contain"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <textarea
                    readOnly
                    value={pixCopiaCola}
                    rows={3}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-mono text-slate-700 resize-none focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(pixCopiaCola);
                      setCopiado(true);
                      setTimeout(() => setCopiado(false), 2500);
                    }}
                    className="w-full bg-[#1d64f2] hover:bg-[#1554d6] text-white font-bold py-3.5 rounded-xl text-sm transition cursor-pointer"
                  >
                    {copiado ? '✓ Código PIX Copiado!' : 'Copiar Código PIX Copia e Cola'}
                  </button>
                </div>

                <p className="text-center text-[11px] text-slate-400">
                  Aguardando confirmação automática do pagamento...
                </p>
              </div>
            ) : (
              <form onSubmit={handleGerarPix} className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setMetodoPagamento('pix')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      metodoPagamento === 'pix'
                        ? 'bg-blue-50 border-[#1d64f2] text-[#1d64f2]'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    PIX (Instantâneo)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMetodoPagamento('cartao')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      metodoPagamento === 'cartao'
                        ? 'bg-blue-50 border-[#1d64f2] text-[#1d64f2]'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Cartão de Crédito
                  </button>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    CPF ou CNPJ do Pagador
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={18}
                    value={docPagador}
                    onChange={(e) => setDocPagador(formatarCpfCnpj(e.target.value))}
                    placeholder="000.000.000-00 ou 00.000.000/0000-00"
                    className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-4 py-3 text-sm font-mono text-[#0a1317] focus:border-[#1d64f2] focus:bg-white focus:outline-none"
                  />
                </div>

                {erroCheckout && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                    {erroCheckout}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={gerandoCheckout}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-4 rounded-xl text-sm sm:text-base shadow-md transition cursor-pointer disabled:opacity-60"
                >
                  {gerandoCheckout ? 'Gerando PIX oficial...' : 'GERAR PIX DE R$ 19,90 →'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
