import { describe, expect, inject, test } from "vitest";

describe("GET /api/v1/status", () => {
  const baseUrl = inject("baseUrl");

  test("retorna data/hora atual e informações reais do banco de dados", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);

    expect(response.status).toBe(200);

    const body = await response.json();
    expect(body.updated_at).toBeDefined();

    const parsedUpdatedAt = new Date(body.updated_at).toISOString();
    expect(body.updated_at).toBe(parsedUpdatedAt);

    expect(body.dependencies.database.version).toBe("16.0");
    expect(body.dependencies.database.max_connections).toBe(100);
    expect(body.dependencies.database.opened_connections).toBe(1);
  });

  test("encerra conexões com o banco entre requisições consecutivas", async () => {
    const firstResponse = await fetch(`${baseUrl}/api/v1/status`);
    expect(firstResponse.status).toBe(200);
    const firstBody = await firstResponse.json();

    const secondResponse = await fetch(`${baseUrl}/api/v1/status`);
    expect(secondResponse.status).toBe(200);
    const secondBody = await secondResponse.json();

    expect(firstBody.dependencies.database.opened_connections).toBe(1);
    expect(secondBody.dependencies.database.opened_connections).toBe(1);
  });

  test("teste sem expect para validar plugin vitest no eslint", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
