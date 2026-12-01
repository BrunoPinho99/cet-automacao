'use client';

import React from 'react';

interface SstScoreGaugeProps {
  score: number; // 0 a 100
  empresaNome?: string;
  cnpj?: string;
  onContratarDiagnostico?: () => void;
  checkoutUrl?: string;
  pontosCriticos?: string[];
  onEditarRespostas?: () => void;
}

export function SstScoreGauge({
  score,
  empresaNome,
  cnpj,
  onContratarDiagnostico,
  checkoutUrl,
  pontosCriticos,
  onEditarRespostas,
}: SstScoreGaugeProps) {
  // Garante que o score fique entre 0 e 100
  const valorScore = Math.max(0, Math.min(100, Math.round(score)));

  // Determinar status e cor de acordo com o score
  let statusTexto = 'Crítico — Alto Risco de Autuação';
  let statusCor = 'text-red-600 bg-red-50 border-red-200';
  let badgeTexto = 'NÃO CONFORME';
  let mensagemAlerta =
    'Identificamos ausência de laudos obrigatórios (PGR/PCMSO) e pendências graves com o eSocial. Sua empresa está sujeita a multas imediatas do Ministério do Trabalho.';

  if (valorScore >= 81) {
    statusTexto = 'Excelente — Em Conformidade';
    statusCor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
    badgeTexto = 'CONFORME';
    mensagemAlerta =
      'Sua empresa possui boa gestão de Segurança e Medicina do Trabalho. Mantenha os vencimentos e exames em dia para evitar penalidades.';
  } else if (valorScore >= 61) {
    statusTexto = 'Moderado — Requer Adequações';
    statusCor = 'text-amber-700 bg-amber-50 border-amber-200';
    badgeTexto = 'ATENÇÃO';
    mensagemAlerta =
      'Existem pendências parciais nos programas ocupacionais ou exames periódicos em atraso.';
  } else if (valorScore >= 31) {
    statusTexto = 'Baixo — Pendências Regulatórias';
    statusCor = 'text-orange-700 bg-orange-50 border-orange-200';
    badgeTexto = 'ALTO RISCO';
    mensagemAlerta =
      'Faltam documentos indispensáveis para atendimento às NRs e eventos de SST no eSocial. Risco iminente de autuação.';
  }

  // Cálculo da posição no arco semicircular de 180 graus (sem ponteiro tradicional)
  // Raio = 90, Centro = (120, 110)
  const anguloGraus = 180 + (valorScore / 100) * 180;
  const anguloRad = (anguloGraus * Math.PI) / 180;
  const raio = 90;
  const cx = 130;
  const cy = 115;
  const indicadorX = cx + raio * Math.cos(anguloRad);
  const indicadorY = cy + raio * Math.sin(anguloRad);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg overflow-hidden max-w-2xl mx-auto animate-fade-in">
      {/* Cabeçalho do Score com Gradiente Midnight Surge */}
      <div className="p-6 sm:p-8 bg-gradient-midnight text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-radial from-blue-500/20 via-transparent to-transparent pointer-events-none" />

        {empresaNome && (
          <div className="mb-2">
            <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
              Diagnóstico Preliminar SST
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mt-0.5">
              {empresaNome}
            </h3>
            {cnpj && (
              <span className="text-xs text-blue-300 font-mono">
                CNPJ: {cnpj}
              </span>
            )}
          </div>
        )}

        {/* Velocímetro em Arco Gradiente (Sem ponteiro mecânico) */}
        <div className="relative w-64 sm:w-72 mx-auto pt-2">
          <svg viewBox="0 0 260 145" className="w-full h-auto overflow-visible">
            <defs>
              {/* Gradiente contínuo: Vermelho -> Laranja -> Amarelo -> Verde */}
              <linearGradient id="scoreGaugeGradient" x1="0%" y1="100%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="30%" stopColor="#f97316" />
                <stop offset="65%" stopColor="#eab308" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>

              {/* Filtro de brilho sutil para o indicador */}
              <filter id="glowIndicator" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Trilho de fundo cinza escuro */}
            <path
              d="M 40 115 A 90 90 0 0 1 220 115"
              fill="none"
              stroke="#334155"
              strokeWidth="18"
              strokeLinecap="round"
            />

            {/* Arco colorido com o gradiente */}
            <path
              d="M 40 115 A 90 90 0 0 1 220 115"
              fill="none"
              stroke="url(#scoreGaugeGradient)"
              strokeWidth="18"
              strokeLinecap="round"
            />

            {/* Marcador luminoso moderno na posição exata do score (sem ponteiro) */}
            <circle
              cx={indicadorX}
              cy={indicadorY}
              r="12"
              fill="#ffffff"
              stroke={valorScore < 35 ? '#ef4444' : valorScore < 65 ? '#f97316' : '#22c55e'}
              strokeWidth="4"
              filter="url(#glowIndicator)"
            />
            <circle
              cx={indicadorX}
              cy={indicadorY}
              r="4"
              fill="#0f172a"
            />
          </svg>

          {/* Valor numérico do Score no centro do arco */}
          <div className="absolute top-[52px] left-0 right-0 text-center">
            <span className="text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">
              {valorScore}
            </span>
            <span className="text-base sm:text-lg font-bold text-slate-400">
              /100
            </span>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-300 mt-0.5">
              Score SST
            </div>
          </div>
        </div>

        {/* Legenda dos extremos */}
        <div className="flex justify-between items-center text-[11px] font-bold text-slate-400 px-8 mt-1">
          <span className="text-red-400 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
            0 (Crítico)
          </span>
          <span className="text-emerald-400 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            100 (Conforme)
          </span>
        </div>
      </div>

      {/* Barra de Gradiente Linear Complementar */}
      <div className="p-6 sm:p-7 space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase text-slate-500 tracking-wider">
              Termômetro de Conformidade
            </span>
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${statusCor}`}>
              {badgeTexto}
            </span>
          </div>

          {/* Barra contínua de 4 cores */}
          <div className="relative h-4 w-full rounded-full overflow-hidden shadow-inner bg-slate-200">
            <div
              className="h-full w-full"
              style={{
                background: 'linear-gradient(to right, #ef4444 0%, #f97316 35%, #eab308 70%, #22c55e 100%)',
              }}
            />
            {/* Indicador deslizante na barra */}
            <div
              className="absolute top-0 bottom-0 w-3 bg-white border-2 border-slate-900 rounded-full shadow-md transform -translate-x-1/2 transition-all duration-500"
              style={{ left: `${valorScore}%` }}
              title={`Score: ${valorScore}/100`}
            />
          </div>

          <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-medium">
            <span>Risco Alto</span>
            <span>Atenção</span>
            <span>Regular</span>
            <span>Conforme</span>
          </div>
        </div>

        {/* Caixa de Alerta Visual - Destaca que o Score está Baixo */}
        {valorScore < 60 && (
          <div className="bg-red-50/90 border border-red-200/80 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-red-900">
                Atenção: Score em nível de risco iminente
              </h4>
              <p className="text-xs text-red-700 leading-relaxed">
                {mensagemAlerta}
              </p>
              <div className="pt-2 text-[11px] font-semibold text-red-800 flex flex-wrap gap-2">
                {(pontosCriticos && pontosCriticos.length > 0
                  ? pontosCriticos
                  : ['Ausência de PGR / PCMSO', 'eSocial SST Não Transmitido', 'Risco de Fiscalização']
                ).map((item, idx) => (
                  <span key={idx} className="bg-white/80 px-2 py-0.5 rounded border border-red-200">
                    ⚠️ {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* RESUMO DO DIAGNÓSTICO BASEADO NO QUESTIONÁRIO */}
        <div className="bg-blue-50/80 border border-blue-200/90 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start justify-between gap-3.5">
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-lg">
              📋
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-blue-900 flex items-center gap-2">
                <span>Diagnóstico Apurado das Declarações</span>
                <span className="text-[10px] font-semibold bg-blue-200/70 text-blue-800 px-2 py-0.5 rounded-full">
                  Questionário SST Preenchido
                </span>
              </h4>
              <p className="text-xs text-blue-800 leading-relaxed">
                Este score preliminar foi apurado com base no enquadramento fiscal do CNAE e nas informações de programas (PGR, PCMSO, ASO e eSocial) declaradas no formulário.
              </p>
              <p className="text-xs text-blue-900 leading-relaxed font-semibold">
                ⚡ Próximo passo: Para receber o <strong>laudo técnico detalhado</strong> com valores de multas aplicáveis, plano de ação corretivo e protocolo de regularização com ART/CREA, libere o relatório executivo abaixo.
              </p>
            </div>
          </div>
          {onEditarRespostas && (
            <button
              type="button"
              onClick={onEditarRespostas}
              className="shrink-0 text-xs text-blue-700 hover:text-blue-950 font-bold underline underline-offset-2 py-1 px-3 bg-white/70 hover:bg-white rounded-lg border border-blue-200 transition cursor-pointer"
            >
              ✏️ Editar Respostas
            </button>
          )}
        </div>

        {/* CARD CTA FORTE E DE ALTA CONVERSÃO: GERAR DIAGNÓSTICO POR R$ 19,90 */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#061533] via-[#0b2a66] to-[#0056ff] p-6 sm:p-7 text-white shadow-xl border border-blue-400/30">
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-emerald-400/15 blur-2xl pointer-events-none" />

          <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider shadow-xs">
                <span>🔥 Oferta Especial • 80% OFF</span>
              </div>
              <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
                Proteja sua Empresa e Libere o Diagnóstico Completo Agora
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-blue-100">
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>Mapeamento exato das multas e riscos no eSocial</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>Plano de ação imediato para PGR, PCMSO e ASOs</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>Laudo técnico individualizado liberado na hora</span>
                </li>
              </ul>
            </div>

            <div className="text-left sm:text-right shrink-0 bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl px-5 py-3.5 w-full sm:w-auto">
              <div className="text-xs text-blue-200 line-through">
                De R$ 99,00
              </div>
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 tracking-tight">
                R$ 19,90
              </div>
              <div className="text-[11px] text-blue-100 font-semibold">
                Taxa única • Acesso imediato
              </div>
            </div>
          </div>

          {/* Botão de Ação CTA de Alto Contraste */}
          <div className="relative mt-6 space-y-2.5">
            {checkoutUrl ? (
              <a
                href={checkoutUrl}
                target={checkoutUrl.startsWith('#') ? undefined : '_blank'}
                rel={checkoutUrl.startsWith('#') ? undefined : 'noopener noreferrer'}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-300 hover:to-emerald-400 active:scale-[0.99] text-slate-950 font-black py-4 px-6 rounded-xl text-base sm:text-lg transition-all shadow-[0_10px_30px_-5px_rgba(16,185,129,0.7)] text-center"
              >
                <span>LIBERAR DIAGNÓSTICO COMPLETO POR R$ 19,90</span>
                <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            ) : (
              <button
                type="button"
                onClick={onContratarDiagnostico}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-300 hover:to-emerald-400 active:scale-[0.99] text-slate-950 font-black py-4 px-6 rounded-xl text-base sm:text-lg transition-all shadow-[0_10px_30px_-5px_rgba(16,185,129,0.7)] text-center cursor-pointer"
              >
                <span>LIBERAR DIAGNÓSTICO COMPLETO POR R$ 19,90</span>
                <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            )}
            <p className="text-center text-[11px] text-blue-100/90 font-medium">
              🔒 Pagamento 100% seguro via PIX ou Cartão • Liberação automática após confirmação
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
