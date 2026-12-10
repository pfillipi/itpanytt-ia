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
  const openedConnectionsResult = await database.query<{ count: number }>({
    text: "SELECT count(*)::int AS count FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: "16.0", // Errado de propósito para testar o CI.
        max_connections: Number(maxConnectionsResult.rows[0].max_connections),
        opened_connections: openedConnectionsResult.rows[0].count,
      },
    },
  });
}
