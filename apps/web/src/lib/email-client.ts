import nodemailer from 'nodemailer';

export interface EnviarEmailParams {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export interface EnviarEmailResult {
  sucesso: boolean;
  provider: 'resend' | 'smtp';
  messageId?: string;
}

/**
 * Envia um e-mail transacional usando Resend (se RESEND_API_KEY estiver configurada)
 * ou SMTP via Nodemailer (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS).
 */
export async function enviarEmail({
  to,
  subject,
  html,
  text,
}: EnviarEmailParams): Promise<EnviarEmailResult> {
  const emailFrom =
    process.env.EMAIL_FROM ||
    process.env.SMTP_USER ||
    'CET Automação <nao-responda@cetautomacao.com.br>';

  // 1. Suporte via Resend API
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: emailFrom,
        to: [to],
        subject,
        html,
        ...(text ? { text } : {}),
      }),
      signal: AbortSignal.timeout(10000),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(`Erro Resend: ${data?.message || response.statusText}`);
    }

    return {
      sucesso: true,
      provider: 'resend',
      messageId: data?.id,
    };
  }

  // 2. Suporte via SMTP (Nodemailer)
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpHost || !smtpUser || !smtpPass) {
    throw new Error(
      'Serviço de e-mail não configurado. Defina RESEND_API_KEY ou SMTP_HOST, SMTP_USER e SMTP_PASS no .env.'
    );
  }

  const smtpPort = Number(process.env.SMTP_PORT || '587');
  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const info = await transporter.sendMail({
    from: emailFrom,
    to,
    subject,
    html,
    ...(text ? { text } : {}),
  });

  return {
    sucesso: true,
    provider: 'smtp',
    messageId: info.messageId,
  };
}

export interface DiagnosticoEmailData {
  nomeContato: string;
  nomeEmpresa: string;
  protocolo?: string | null;
  rotaRecomendada?: string | null;
  scoreComercial?: number | null;
  scoreSST?: number | null;
  resumo?: string | null;
}

export function gerarHtmlDiagnostico(data: DiagnosticoEmailData): string {
  const {
    nomeContato,
    nomeEmpresa,
    protocolo,
    rotaRecomendada,
    scoreComercial,
    scoreSST,
    resumo,
  } = data;

  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Diagnóstico SST - ${nomeEmpresa}</title>
</head>
<body style="margin:0;padding:0;background-color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1e293b;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc;padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:12px;border:1px solid #e2e8f0;overflow:hidden;">
          <tr>
            <td style="background-color:#0f172a;padding:24px 32px;color:#ffffff;">
              <h1 style="margin:0;font-size:20px;font-weight:700;">Diagnóstico SST</h1>
              <p style="margin:6px 0 0;font-size:14px;color:#cbd5e1;">${nomeEmpresa}${protocolo ? ` • Protocolo ${protocolo}` : ''}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">
                Olá, <strong>${nomeContato}</strong>!
              </p>
              <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#475569;">
                Segue o resumo do diagnóstico de Saúde e Segurança do Trabalho (SST) realizado para a empresa <strong>${nomeEmpresa}</strong>.
              </p>

              ${
                scoreComercial != null || scoreSST != null || rotaRecomendada
                  ? `
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;background-color:#f1f5f9;border-radius:8px;padding:16px;">
                ${
                  rotaRecomendada
                    ? `<tr><td style="padding:4px 0;font-size:14px;"><strong>Rota recomendada:</strong> ${rotaRecomendada}</td></tr>`
                    : ''
                }
                ${
                  scoreSST != null
                    ? `<tr><td style="padding:4px 0;font-size:14px;"><strong>Score SST:</strong> ${scoreSST}</td></tr>`
                    : ''
                }
                ${
                  scoreComercial != null
                    ? `<tr><td style="padding:4px 0;font-size:14px;"><strong>Score Comercial:</strong> ${scoreComercial}</td></tr>`
                    : ''
                }
              </table>
              `
                  : ''
              }

              ${
                resumo
                  ? `
              <div style="margin-bottom:24px;padding:16px;border-left:4px solid #2563eb;background-color:#eff6ff;border-radius:4px;">
                <p style="margin:0 0 8px;font-size:13px;font-weight:700;text-transform:uppercase;color:#1d4ed8;">Resumo do Diagnóstico</p>
                <p style="margin:0;font-size:14px;line-height:1.6;color:#1e293b;white-space:pre-line;">${resumo}</p>
              </div>
              `
                  : ''
              }

              <p style="margin:0;font-size:14px;line-height:1.6;color:#475569;">
                Em caso de dúvidas ou para dar continuidade ao atendimento, basta responder a este e-mail.
              </p>
            </td>
          </tr>
          <tr>
            <td style="background-color:#f8fafc;padding:16px 32px;border-top:1px solid #e2e8f0;text-align:center;">
              <p style="margin:0;font-size:12px;color:#94a3b8;">CET Automação • Diagnóstico e Gestão SST</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}
