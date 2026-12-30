import type { Metadata } from "next";
import Link from "next/link";
import { contactEmail } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com o site: correções, inclusão ou retirada de corridas e dados pessoais.",
};

export default function ContatoPage() {
  return (
    <div className="container-page flex max-w-2xl flex-col gap-5 px-4 text-neutral-300">
      <h1 className="text-3xl font-medium tracking-tight text-neutral-100">Contato</h1>
      <p>
        Achou um dado errado em uma corrida? Abra a página dela e use
        <strong className="text-neutral-100"> Reportar erro</strong>. O aviso chega direto
        para a gente.
      </p>
      {contactEmail ? (
        <p>
          Para incluir ou retirar uma prova, ou tratar dos seus dados pessoais, escreva para{" "}
          <a className="text-accent underline" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
          .
        </p>
      ) : (
        <p>
          O e-mail de contato ainda está sendo configurado. Enquanto isso, use o botão
          Reportar erro na página da corrida.
        </p>
      )}
      <p>
        Tem uma assessoria ou grupo de corrida?{" "}
        <Link className="text-accent underline" href="/assessorias/cadastrar">
          Cadastre aqui
        </Link>
        .
      </p>
    </div>
  );
}
