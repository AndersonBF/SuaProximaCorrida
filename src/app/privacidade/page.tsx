import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Quais dados o site coleta, para que usa e como pedir a exclusão.",
};

const SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "O que coletamos",
    items: [
      "Conta (opcional): nome, e-mail e senha. A senha é guardada somente como hash. No login com Google, recebemos nome, e-mail e um identificador da conta.",
      "Corridas salvas por quem tem conta.",
      "Acessos: páginas visitadas, horário, tipo de aparelho, site de origem e localização aproximada (país, estado e cidade), ligados a um identificador aleatório.",
      "Cliques no botão de inscrição, somados por corrida.",
      "Avisos de erro e cadastros de assessorias: o que você escrever no formulário, inclusive o contato informado.",
    ],
  },
  {
    title: "Para que usamos",
    items: [
      "Fazer sua conta funcionar e enviar e-mails de boas-vindas e de recuperação de senha.",
      "Entender o que é mais procurado e melhorar o site.",
      "Corrigir dados de corridas e responder a pedidos.",
    ],
  },
  {
    title: "Cookies",
    items: [
      "Um cookie de sessão mantém você conectado por até 7 dias.",
      "Um cookie com identificador aleatório conta visitantes por até 1 ano.",
      "Você pode apagar ou bloquear cookies no navegador; sem o de sessão, o login não funciona.",
    ],
  },
  {
    title: "Serviços de terceiros",
    items: [
      "O site é hospedado na Vercel, e os dados ficam em um banco de dados de um provedor em nuvem.",
      "Os mapas vêm do OpenStreetMap, que recebe o endereço IP do seu aparelho. A busca por cidade envia o nome digitado a esse serviço.",
      "Sua localização só é usada se você autorizar, para mostrar corridas próximas. Ela não é gravada no nosso banco.",
      "Os links de inscrição e de fotos levam a outros sites, que têm políticas próprias.",
    ],
  },
  {
    title: "Seus direitos",
    items: [
      "Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir acesso, correção ou exclusão dos seus dados.",
      "Não vendemos dados pessoais.",
    ],
  },
];

export default function PrivacidadePage() {
  return (
    <div className="container-page flex max-w-2xl flex-col gap-6 px-4 text-neutral-300">
      <h1 className="text-3xl font-medium tracking-tight text-neutral-100">
        Política de privacidade
      </h1>
      {SECTIONS.map((s) => (
        <section key={s.title} className="flex flex-col gap-2">
          <h2 className="text-lg font-medium text-neutral-100">{s.title}</h2>
          <ul className="list-disc space-y-1 pl-5">
            {s.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </section>
      ))}
      <p>
        Para exercer seus direitos, fale com a gente pela{" "}
        <Link className="text-accent underline" href="/contato">
          página de contato
        </Link>
        .
      </p>
      <p className="text-sm text-neutral-500">Atualizada em dezembro de 2026.</p>
    </div>
  );
}
