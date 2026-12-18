import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cartilha5x2, resumoNumeros } from "@/data/cartilha5x2";

// Mostra o pop-up uma vez por sessão do navegador (volta a aparecer numa nova visita).
const STORAGE_KEY = "sindetur:popup-cartilha-5x2";
const DELAY_MS = 1200;

function jaFoiDispensado() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function marcarComoDispensado() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Navegação privada ou armazenamento bloqueado: o pop-up apenas pode reaparecer.
  }
}

export default function CartilhaPopup() {
  const [open, setOpen] = useState(false);
  const botaoBaixarRef = useRef(null);

  useEffect(() => {
    if (jaFoiDispensado()) return undefined;
    const timer = window.setTimeout(() => setOpen(true), DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const fechar = () => {
    marcarComoDispensado();
    setOpen(false);
  };

  // Ao baixar, o diálogo só fecha depois que o navegador iniciou o download.
  const aoBaixar = () => {
    marcarComoDispensado();
    window.setTimeout(() => setOpen(false), 300);
  };

  return (
    <Dialog open={open} onOpenChange={(aberto) => (aberto ? setOpen(true) : fechar())}>
      <DialogContent
        className="w-[calc(100%-2rem)] max-w-md gap-0 overflow-hidden rounded-2xl border-0 p-0"
        onOpenAutoFocus={(evento) => {
          // O foco inicial vai para a ação principal (baixar), não para o "X".
          evento.preventDefault();
          botaoBaixarRef.current?.focus({ preventScroll: true });
        }}
      >
        <div className="h-1.5 bg-primary" />

        <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            <FileText className="h-3.5 w-3.5" />
            Material para associados
          </span>

          <DialogTitle className="mt-4 pr-6 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl">
            {cartilha5x2.titulo}
          </DialogTitle>
          <DialogDescription className="mt-3 text-base leading-relaxed text-muted-foreground">
            O que muda nas empresas de turismo a partir de 16 de dezembro de 2026.
          </DialogDescription>

          <ul className="mt-5 grid grid-cols-3 gap-2">
            {resumoNumeros.map((item) => (
              <li
                key={item.valor}
                className="rounded-lg bg-secondary px-2 py-3 text-center"
              >
                <span className="block font-display text-xl font-bold text-foreground">
                  {item.valor}
                </span>
                <span className="mt-1 block text-[11px] leading-tight text-muted-foreground">
                  {item.legenda}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Regras por convenção (Capital, FETHESP e Interior), exemplos de escalas e respostas às
            dúvidas mais frequentes das empresas.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <Button
              asChild
              size="lg"
              className="h-12 w-full rounded-lg bg-primary font-semibold text-white hover:bg-primary/90"
            >
              <a ref={botaoBaixarRef} href={cartilha5x2.url} download={cartilha5x2.arquivo} onClick={aoBaixar}>
                <Download className="mr-1 h-4 w-4" />
                Baixar a cartilha (PDF)
              </a>
            </Button>
            <Link
              to={cartilha5x2.rota}
              onClick={fechar}
              className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Ver a página sobre a escala 5x2
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
