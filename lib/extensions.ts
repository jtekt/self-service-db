import "server-only";

import { format } from "node-pg-format";
import { withDatabase } from "@/db";

export type Extension = { name: string; enabled: boolean };

// Only the given extensions that the server can actually install, and
// whether each is already enabled in that database
export const getExtensions = (database: string, names: string[]) =>
  withDatabase(database, async (client) => {
    const query = `SELECT name, installed_version IS NOT NULL AS enabled
      FROM pg_catalog.pg_available_extensions
      WHERE name = ANY($1)
      ORDER BY name;`;
    const { rows } = await client.query<Extension>(query, [names]);
    return rows;
  });

// No CASCADE: PostgreSQL refuses to drop an extension that objects still use
export const setExtension = (database: string, name: string, enabled: boolean) =>
  withDatabase(database, (client) =>
    client.query(
      format(
        enabled
          ? `CREATE EXTENSION IF NOT EXISTS %I`
          : `DROP EXTENSION IF EXISTS %I`,
        name
      )
    )
  );
