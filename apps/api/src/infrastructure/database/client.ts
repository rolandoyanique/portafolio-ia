import postgres from "postgres";

export type DatabaseClient = ReturnType<typeof postgres>;

export function createDatabaseClient(connectionString: string): DatabaseClient {
  return postgres(connectionString, { max: 10 });
}
