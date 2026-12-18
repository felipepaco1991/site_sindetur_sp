import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Download, FileText, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  avisoLegal,
  baseLegal,
  cartilha5x2,
  comparativoNucleos,
  conteudoCompleto,
  convencoes,
  introducao,
  nucleos,
  passoAPasso,
  pontosLei,
  resumoNumeros,
  tabelaLei,
} from "@/data/cartilha5x2";

function DownloadButton({ className = "", children = "Baixar a cartilha (PDF)" }) {
  return (
    <Button
      asChild
      size="lg"
      className={`h-12 rounded-lg bg-primary px-7 font-semibold text-white hover:bg-primary/90 ${className}`}
    >
      <a href={cartilha5x2.url} download={cartilha5x2.arquivo}>
        <Download className="mr-1 h-4 w-4" />
        {children}
      </a>
    </Button>
  );
}

function SectionTitle({ eyebrow, title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-3xl"
    >
      <span className="text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</span>
      <h2 className="mt-3 font-display text-3xl font-bold text-foreground lg:text-4xl">{title}</h2>
      {children}
    </motion.div>
  );
}

export default function Escala5x2() {
  return (
    <>
      <section className="bg-foreground py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Circulares
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight lg:text-5xl">
              Sobre a escala 5x2
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
              {cartilha5x2.titulo}: o que muda nas empresas de turismo a partir de 16 de dezembro de
              2026. {cartilha5x2.publico}.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <DownloadButton />
              <a
                href="#resumo"
                className="inline-flex h-12 items-center justify-center gap-2 px-3 text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                Ver o resumo
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-sm text-white/50">
              PDF · {cartilha5x2.paginas} páginas · {cartilha5x2.tamanho}
            </p>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1"
          >
            {resumoNumeros.map((item) => (
              <li
                key={item.valor}
                className="flex items-center gap-5 rounded-xl border border-white/15 bg-white/5 px-6 py-5 sm:flex-col sm:items-start sm:gap-2 lg:flex-row lg:items-center lg:gap-5"
              >
                <span className="shrink-0 whitespace-nowrap font-display text-4xl font-bold text-white lg:min-w-[8.5rem] lg:text-5xl">
                  {item.valor}
                </span>
                <span className="text-sm leading-snug text-white/70">{item.legenda}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      <section id="resumo" className="scroll-mt-24 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="1. A lei" title="O que mudou na lei">
            <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
              {introducao.map((paragrafo) => (
                <p key={paragrafo.slice(0, 24)}>{paragrafo}</p>
              ))}
            </div>
          </SectionTitle>

          <div className="mt-10 overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-xs sm:text-sm">
              <caption className="sr-only">Limites da jornada de trabalho por período</caption>
              <thead>
                <tr className="bg-primary text-white">
                  {tabelaLei.colunas.map((coluna) => (
                    <th key={coluna} scope="col" className="px-3 py-3 font-semibold sm:px-4">
                      {coluna}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tabelaLei.linhas.map((linha) => (
                  <tr key={linha[0]} className="border-t border-border">
                    {linha.map((celula, i) =>
                      i === 0 ? (
                        <th key={celula} scope="row" className="bg-secondary/60 px-3 py-3 font-semibold text-foreground sm:px-4">
                          {celula}
                        </th>
                      ) : (
                        <td key={celula} className="px-3 py-3 text-foreground sm:px-4">
                          {celula}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pontosLei.map((ponto, i) => (
              <motion.article
                key={ponto.titulo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-xl border border-border bg-white p-6 shadow-sm"
              >
                <h3 className="text-base font-semibold text-foreground">{ponto.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ponto.texto}</p>
              </motion.article>
            ))}
          </div>
          <p className="mt-6 text-xs italic text-muted-foreground">{baseLegal}</p>
        </div>
      </section>

      <section className="bg-secondary/40 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="2. Enquadramento" title="Qual convenção vale para a minha empresa">
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Vale a convenção do local onde o empregado trabalha. A empresa com estabelecimentos em
              cidades de bases diferentes aplica, em cada um, a convenção daquela base.
            </p>
          </SectionTitle>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {convencoes.map((item, i) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col rounded-xl border border-border bg-white p-6"
              >
                <h3 className="font-display text-xl font-bold text-foreground">{item.nucleo}</h3>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-primary">
                  Sindicato de empregados
                </p>
                <p className="mt-1 text-sm leading-relaxed text-foreground">{item.sindicatos}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-primary">
                  Onde se aplica
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.aplicacao}</p>
              </motion.article>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Se o município da empresa não aparecer em nenhuma das listas do Anexo, ou em caso de dúvida
            sobre o enquadramento, consulte o Sindetur-SP antes de montar as escalas. Para abrir a
            convenção de cada cidade, acesse a página{" "}
            <Link to="/cct" className="font-medium text-primary underline-offset-4 hover:underline">
              CCT&apos;S
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="3. Diferenças" title="O que muda conforme o núcleo">
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Os limites da lei valem para todos. A forma de distribuir as horas e de organizar as
              escalas varia conforme a convenção.
            </p>
          </SectionTitle>

          {/* Telas médias e grandes: tabela comparativa */}
          <div className="mt-10 hidden overflow-hidden rounded-xl border border-border md:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Comparativo das regras por núcleo</caption>
              <thead>
                <tr className="bg-primary text-white">
                  <th scope="col" className="w-1/5 px-4 py-3 font-semibold">
                    Tema
                  </th>
                  {nucleos.map((nucleo) => (
                    <th key={nucleo} scope="col" className="px-4 py-3 font-semibold">
                      {nucleo}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparativoNucleos.map((linha) => (
                  <tr key={linha.tema} className="border-t border-border align-top">
                    <th scope="row" className="bg-secondary/60 px-4 py-4 font-semibold text-foreground">
                      {linha.tema}
                    </th>
                    {linha.valores.map((valor, i) => (
                      <td key={nucleos[i]} className="px-4 py-4 leading-relaxed text-foreground">
                        {valor}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Celulares: um cartão por tema */}
          <div className="mt-10 space-y-4 md:hidden">
            {comparativoNucleos.map((linha) => (
              <article key={linha.tema} className="rounded-xl border border-border bg-white p-5">
                <h3 className="text-base font-semibold text-foreground">{linha.tema}</h3>
                <dl className="mt-3 space-y-3">
                  {linha.valores.map((valor, i) => (
                    <div key={nucleos[i]}>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-primary">
                        {nucleos[i]}
                      </dt>
                      <dd className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{valor}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <SectionTitle eyebrow="4. Na prática" title="Passo a passo para a empresa">
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Um roteiro objetivo para adequar escalas, folha de pagamento e acordos à nova jornada.
            </p>
          </SectionTitle>

          <ol className="space-y-3">
            {passoAPasso.map((passo, i) => (
              <motion.li
                key={passo}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="flex gap-4 rounded-xl border border-border bg-white p-4 sm:p-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-0.5 text-sm leading-relaxed text-foreground">{passo}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-foreground py-20 text-white lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
              <FileText className="h-4 w-4" />
              Cartilha completa
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold lg:text-4xl">
              Leia a cartilha na íntegra
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-white/70">
              Esta página traz um resumo. O PDF reúne todo o conteúdo e é o material de referência para
              as empresas associadas.
            </p>
            <ul className="mt-6 space-y-2">
              {conteudoCompleto.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-white/80">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <DownloadButton />
            </div>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/5 p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold">Fale com o Sindetur-SP</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              A empresa com uma necessidade que a convenção do seu núcleo não atende pode negociar
              acordo coletivo diretamente com o sindicato de empregados da sua base. O Sindetur-SP
              orienta as empresas associadas nessa negociação.
            </p>
            <a
              href="tel:+551133508080"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-primary"
            >
              <Phone className="h-4 w-4" />
              (11) 3350 8080
            </a>
            <p className="mt-2 text-sm text-white/70">
              <a
                href="mailto:sindetursp@sindetursp.org.br"
                className="underline-offset-4 hover:text-white hover:underline"
              >
                sindetursp@sindetursp.org.br
              </a>
            </p>
            <Link
              to="/contato"
              className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Ir para a página de contato
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-8">
        <p className="mx-auto max-w-4xl px-4 text-center text-xs leading-relaxed text-muted-foreground sm:px-6">
          {avisoLegal}
        </p>
      </section>
    </>
  );
}
