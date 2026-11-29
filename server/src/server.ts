import "dotenv/config";
import "@/models";
import { createApp } from "@/app";
import sequelize from "@/config/database";

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

async function connectDatabase(): Promise<void> {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    console.log("Conexión a la base de datos establecida");
  } catch (error) {
    console.warn(
      "No se pudo conectar a la base de datos. El server sigue levantando igual para servir los endpoints mockeados.",
    );
    console.warn(error);
  }
}

async function start(): Promise<void> {
  await connectDatabase();

  const app = await createApp();

  app.listen(PORT, () => {
    console.log(`Server running in http://localhost:${PORT}`);
  });
}

start();
