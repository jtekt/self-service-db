export const {
  DB_HOST = "localhost",
  DB_PORT = "5432",
  DB_USER = "postgres",
  DB_PASSWORD = "password",
  DB_USE_SSL,
  DB_SSL_REJECT_UNAUTHORIZED,

  SESSION_COOKIE_NAME = "self_db_session",
  SESSION_SECRET = "",

  ROLE_OPTIONS = "NOSUPERUSER,CREATEDB,CREATEROLE,INHERIT",
  ALLOWED_EXTENSIONS = "",

  NEXT_PUBLIC_PREFIX_DB_NAME_WITH_USERNAME,
  NEXT_PUBLIC_DISABLE_USER_REGISTRATION,
  NEXT_PUBLIC_DISABLE_DATABASE_CREATION,

  // Specific to RDS
  RDS_PROXY_NAME,
  AWS_ACCESS_KEY = "",
  AWS_SECRET_ACCESS_KEY = "",
  AWS_REGION = "us-east-1",
  RDS_PROXY_AUTH_SECRET_PREFIX = "self-service-db-users",
} = process.env;

// export const encodedJwtSecret = new TextEncoder().encode(JWT_SECRET);
export const roleOptions = ROLE_OPTIONS.split(",").join(" ");
export const allowedExtensions = ALLOWED_EXTENSIONS.split(",")
  .map((name) => name.trim())
  .filter(Boolean);

export const usernameRegex = /^[a-z][a-z0-9_]*$/;
