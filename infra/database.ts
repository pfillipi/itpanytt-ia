import { Client, type QueryConfig } from "pg";

// Abre uma conexão por consulta e sempre a fecha no final, para não deixar
// conexões penduradas no banco.
async function query<T = unknown>(queryObject: string | QueryConfig) {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });

  try {
    await client.connect();
    return await client.query<T>(queryObject);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
