import { NextResponse } from 'next/server';
import { prisma } from '@cet/db';
import { enviarEmail, gerarHtmlDiagnostico } from '@/lib/email-client';

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json().catch(() => ({}));
    const emailDestinoInput = typeof body.email === 'string' ? body.email.trim() : '';
    const mensagemAdicional = typeof body.mensagem === 'string' ? body.mensagem.trim() : '';

    const lead = await prisma.lead.findUnique({
      where: { id },
      include: {
        empresa: true,
        contato: true,
        fichas: {
          orderBy: { criado_em: 'desc' },
          take: 1,
          include: {
            score_sst: true,
            score_comercial: true,
            rota: true,
          },
        },
      },
    });

    if (!lead) {
      return NextResponse.json({ error: 'Lead não encontrado' }, { status: 404 });
    }

    const emailDestino = emailDestinoInput || lead.contato?.email || '';
    if (!emailDestino) {
      return NextResponse.json(
        { error: 'Nenhum e-mail de destino informado para este lead.' },
        { status: 400 }
      );
    }

    const ficha = lead.fichas[0];
    const nomeEmpresa = lead.empresa?.razao_social || 'Empresa';
    const nomeContato = lead.contato?.nome || 'Cliente';

    const html = gerarHtmlDiagnostico({
      nomeContato,
      nomeEmpresa,
      protocolo: lead.protocolo,
      rotaRecomendada: ficha?.rota?.rota ?? null,
      scoreComercial: ficha?.score_comercial?.total ?? null,
      scoreSST: ficha?.score_sst?.total ?? null,
      resumo: mensagemAdicional || null,
    });

    const resultado = await enviarEmail({
      to: emailDestino,
      subject: `Diagnóstico SST - ${nomeEmpresa}${lead.protocolo ? ` (${lead.protocolo})` : ''}`,
      html,
    });

    await prisma.auditoria.create({
      data: {
        entidade: 'Lead',
        entidade_id: lead.id,
        acao: 'EMAIL_DIAGNOSTICO_ENVIADO',
        depois: {
          to: emailDestino,
          provider: resultado.provider,
          messageId: resultado.messageId ?? null,
        },
      },
    });

    return NextResponse.json({
      sucesso: true,
      provider: resultado.provider,
      messageId: resultado.messageId,
      to: emailDestino,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao enviar e-mail';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
