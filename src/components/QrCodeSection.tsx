import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, QrCode, Smartphone } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

export function QrCodeSection() {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const targetUrl = PORTFOLIO_CONFIG.publicUrl;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(targetUrl, {
      width: 512,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#09090b',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setError('Unable to generate QR code.');
      });

    return () => {
      active = false;
    };
  }, [targetUrl]);

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = 'erfan-portfolio-qr.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="qr-code" className="border-b border-zinc-800/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900/90 via-zinc-900/60 to-zinc-950 p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
              <QrCode className="h-3.5 w-3.5" />
              Shareable QR Code
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {PORTFOLIO_CONFIG.personal.name} — Portfolio QR
            </h2>

            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              Scan this high-contrast QR code with any smartphone camera to open my
              public portfolio directly, or download it as a high-resolution PNG.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2.5 font-mono text-xs text-cyan-300">
              <Smartphone className="h-4 w-4 text-cyan-400" />
              <span>{targetUrl}</span>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleDownload}
                disabled={!qrDataUrl}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                Download QR Code (PNG)
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="rounded-2xl border border-zinc-700 bg-white p-4 shadow-2xl">
              {error ? (
                <div className="flex h-52 w-52 items-center justify-center text-center text-xs text-red-600">
                  {error}
                </div>
              ) : qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt={`QR code for ${targetUrl}`}
                  className="h-52 w-52 sm:h-56 sm:w-56"
                />
              ) : (
                <div className="flex h-52 w-52 items-center justify-center text-xs text-zinc-500">
                  Generating QR...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
