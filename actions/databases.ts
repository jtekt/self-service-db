"use server";
import { cache } from "react";
import { getUserIdFromSession } from "@/lib/sessions";
import {
  createDb,
  deleteDB,
  getDbOfUser,
  getDbsOfuser,
  getUserNameById,
} from "@/lib/databases";
import { getExtensions, setExtension } from "@/lib/extensions";
import {
  DB_HOST,
  DB_PORT,
  NEXT_PUBLIC_PREFIX_DB_NAME_WITH_USERNAME,
  NEXT_PUBLIC_DISABLE_DATABASE_CREATION,
  allowedExtensions,
} from "@/config";
import { isEnabled } from "@/lib/utils";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const getDatabasesCache = cache(async () => {
  const userId = await getUserIdFromSession();
  return await getDbsOfuser(userId as number);
});

export const getDatabaseCache = cache(async (dbName: string) => {
  const userId = await getUserIdFromSession();
  const username = await getUserNameById(userId as number);
  const db = await getDbOfUser(userId as number, dbName);

  return { username, db, host: DB_HOST, port: DB_PORT };
});

export const createDbAction = async (state: any, name: string) => {
  // NOTE: this is no longer an action as used by a form's action attribute

  if (isEnabled(NEXT_PUBLIC_DISABLE_DATABASE_CREATION))
    return { error: "This instance does not allow database creation" };

  let dbName: string;
  try {
    const userId = await getUserIdFromSession();
    const username = await getUserNameById(userId as number);

    dbName = isEnabled(NEXT_PUBLIC_PREFIX_DB_NAME_WITH_USERNAME)
      ? `${username}-${name}`
      : name;

    await createDb(dbName, username);
  } catch (error: any) {
    return { error: error.message };
  }

  return redirect(`/databases/${dbName}`);
};

export const deleteDbAction = async (dbName: string) => {
  const userId = await getUserIdFromSession();
  const db = await getDbOfUser(userId as number, dbName);

  if (!db) return { error: `${dbName} is not a DB of user ${userId}` };

  try {
    await deleteDB(dbName);
  } catch (error: any) {
    return { error: error.message };
  }

  return redirect(`/databases`);
};

export const getExtensionsCache = cache(async (dbName: string) => {
  if (!allowedExtensions.length) return [];

  const { db } = await getDatabaseCache(dbName);
  if (!db) return [];

  // Optional section: never fail the whole database page over it
  try {
    return await getExtensions(db, allowedExtensions);
  } catch (error) {
    console.error(error);
    return [];
  }
});

export const setExtensionAction = async (
  dbName: string,
  name: string,
  enabled: boolean
) => {
  if (!allowedExtensions.includes(name))
    return { error: `Extension ${name} is not allowed` };

  const userId = await getUserIdFromSession();
  const db = await getDbOfUser(userId as number, dbName);

  if (!db) return { error: `${dbName} is not a DB of user ${userId}` };

  try {
    await setExtension(db, name, enabled);
  } catch (error: any) {
    return { error: error.message };
  }

  revalidatePath(`/databases/${dbName}`);
  return {};
};
