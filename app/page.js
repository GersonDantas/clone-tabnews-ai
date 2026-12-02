import { Suspense } from "react";
import Confetti from "./confetti";

async function ContentTotal() {
  let total = null;

  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { cache: "no-store", signal: AbortSignal.timeout(8000) },
    );
    const count = response.headers.get("x-pagination-total-rows");

    if (!response.ok || count === null || !/^\d+$/.test(count)) {
      throw new Error("Resposta inválida da API do TabNews");
    }

    total = Number(count).toLocaleString("pt-BR");
  } catch (error) {
    console.error("Não foi possível consultar o total de conteúdos:", error);
  }

  return total !== null ? (
    <>
      <strong>{total}</strong> conteúdos publicados no TabNews
    </>
  ) : (
    "Não foi possível carregar o total de conteúdos agora."
  );
}

export default function Home() {
  return (
    <main>
      <Confetti />
      <p className="status">Em construção</p>
      <h1>TabNews</h1>
      <p className="description">
        estamos nesse exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p className="total" aria-live="polite">
        <Suspense fallback="Carregando total de conteúdos…">
          <ContentTotal />
        </Suspense>
      </p>
      <a href="https://www.tabnews.com.br">Visite o TabNews oficial →</a>
    </main>
  );
}
