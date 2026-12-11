import Confetti from "./confetti";

const TABNEWS_URL = "https://www.tabnews.com.br";
const SITE_URL = "https://itpanytt.vercel.app/";

// Página gerada estaticamente e regenerada em segundo plano (ISR) a cada 60s,
// em vez de consultar a API do TabNews a cada requisição.
export const revalidate = 60;

async function getTabNewsTotal(): Promise<number | null> {
  try {
    const res = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&page=1&per_page=1`,
      {
        next: { revalidate },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!res.ok) return null;
    const header = res.headers.get("x-pagination-total-rows");
    if (header === null) return null;
    const total = Number(header);
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

const = 0125;


export default async function Home() {
  const total = await getTabNewsTotal();

  return (
    <main>
      <Confetti />
      <h1>Under bygging</h1>
      <p className="mensagem" lang="nb">
        Vi holder for tiden på å gjenoppbygge ITpånytt, et nettbasert rom for de
        som jobber innen teknologi og trenger å konsumere innhold med konkret
        verdi
      </p>
      <p className="tabnews">
        {total !== null
          ? `${total.toLocaleString("pt-BR")} innholdsstykker publisert på siden`
          : "Det var ikke mulig å laste inn alt innholdet."}
        <br />
        <a href={SITE_URL} target="_blank" rel="noopener noreferrer">
          Besøk siden
        </a>
      </p>
    </main>
  );
}
