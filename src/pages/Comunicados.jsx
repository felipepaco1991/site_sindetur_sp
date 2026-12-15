import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CalendarDays, Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { comunicados } from "@/data/comunicados";

export default function Comunicados() {
  return (
    <>
      <section className="py-20 lg:py-28 bg-foreground text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">
              Circulares
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold mt-3 font-display leading-tight">
              Comunicados
            </h1>
            <p className="mt-6 text-lg text-white/70 leading-relaxed">
              Resumos das Convenções Coletivas de Trabalho 2026/2028 por base territorial, com os
              principais pontos para as empresas. Escolha o tema e baixe o comunicado em PDF.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
            {comunicados.map((item, i) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col rounded-xl border border-border bg-white p-6 sm:p-8"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <FileText className="h-5 w-5 text-primary" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                      {item.tema}
                    </span>
                  </div>

                  <h2 className="mt-5 text-xl font-bold leading-snug text-foreground font-display">
                    {item.titulo}
                  </h2>

                  <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarDays className="h-4 w-4" />
                    {item.data}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.resumo}</p>

                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-foreground">
                      Bases abrangidas
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {item.bases.map((base) => (
                        <li
                          key={base}
                          className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground"
                        >
                          {base}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Button
                  asChild
                  size="lg"
                  className="mt-8 h-12 w-full rounded-lg bg-primary font-semibold text-white hover:bg-primary/90"
                >
                  <a href={item.url} download={item.arquivo}>
                    <Download className="mr-1 h-4 w-4" />
                    Baixar comunicado (PDF)
                  </a>
                </Button>
              </motion.article>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-muted-foreground">
            Os comunicados são resumos e não substituem a leitura da convenção da base em que a
            empresa está situada. Consulte a convenção da sua cidade na página{" "}
            <Link to="/cct" className="font-medium text-primary underline-offset-4 hover:underline">
              CCT'S
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
