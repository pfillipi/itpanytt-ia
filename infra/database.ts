import { Client, type ClientConfig, type QueryConfig } from "pg";

// Quando a DATABASE_URL existe (ex.: banco do Neon no Preview da Vercel),
// ela tem preferência sobre as credenciais separadas e a conexão usa SSL.
// Sem ela, usa as credenciais POSTGRES_* do banco local no Docker, sem SSL.
function getClientConfig(): ClientConfig {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

// Abre uma conexão por consulta e sempre a fecha no final, para não deixar
// conexões penduradas no banco.
async function query<T = unknown>(queryObject: string | QueryConfig) {
  const client = new Client(getClientConfig());

  try {
    await client.connect();
    return await client.query<T>(queryObject);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
