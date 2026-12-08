import { describe, expect, inject, test } from "vitest";

describe("Rotas principais", () => {
  const baseUrl = inject("baseUrl");

  test('home retorna 200 e mostra "em construção"', async () => {
    const response = await fetch(`${baseUrl}/`);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(body).toMatch(/em construção/i);
  });

  test("endereço que não existe retorna 404", async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
