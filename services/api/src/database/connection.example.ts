/**
 * Database-team hand-off template only. This module is intentionally not
 * imported by the application and does not create a connection or schema.
 * The local application remains runnable without PostgreSQL.
 */
export interface PostgresConnectionExample {
  connectionString: string;
  ssl: boolean;
}

export function postgresConnectionExample(
  env: NodeJS.ProcessEnv = process.env,
): PostgresConnectionExample {
  const connectionString = env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("Set DATABASE_URL when the database team integrates PostgreSQL.");
  }
  return {
    connectionString,
    ssl: env.NODE_ENV === "production",
  };
}
