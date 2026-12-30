import database from "../../../../infra/database";

// Sempre consulta o banco na hora, sem cache.
export const dynamic = "force-dynamic";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const versionResult = await database.query<{ server_version: string }>(
    "SHOW server_version;",
  );
  const maxConnectionsResult = await database.query<{
    max_connections: string;
  }>("SHOW max_connections;");
  // current_database() funciona tanto com as credenciais separadas quanto
  // com a DATABASE_URL, que não define POSTGRES_DB.
  const openedConnectionsResult = await database.query<{ count: number }>(
    "SELECT count(*)::int AS count FROM pg_stat_activity WHERE datname = current_database();",
  );

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: versionResult.rows[0].server_version,
        max_connections: Number(maxConnectionsResult.rows[0].max_connections),
        opened_connections: openedConnectionsResult.rows[0].count,
      },
    },
  });
}
