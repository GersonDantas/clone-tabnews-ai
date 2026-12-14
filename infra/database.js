import { Client } from "pg";

function getSSLValues() {
  if (process.env.POSTGRES_CA) {
    return {
      ca: process.env.POSTGRES_CA,
    };
  }

  if (process.env.POSTGRES_SSL === "false") {
    return false;
  }

  if (process.env.POSTGRES_SSL === "true") {
    return true;
  }

  return (
    process.env.NODE_ENV === "production" &&
    process.env.POSTGRES_HOST !== "localhost" &&
    process.env.POSTGRES_HOST !== "127.0.0.1"
  );
}

async function getNewClient() {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    ssl: getSSLValues(),
  });

  await client.connect();
  return client;
}

async function query(queryObject) {
  let client;

  try {
    client = await getNewClient();
    return await client.query(queryObject);
  } finally {
    await client?.end();
  }
}

const database = {
  query,
  getNewClient,
};

export default database;
