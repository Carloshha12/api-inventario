import 'dotenv/config';

const { PORT, DATABASE_URL } = process.env;

if (!DATABASE_URL) {
  throw new Error('Falta DATABASE_URL en el entorno');
}

export const env = {
  port: PORT || 3000,
  databaseUrl: DATABASE_URL,
};
