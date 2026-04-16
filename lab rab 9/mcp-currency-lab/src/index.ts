// src/index.ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Инициализация сервера
const server = new McpServer({
  name: "currency-helper",
  version: "1.0.0",
});

// Эмуляция курсов валют
const rates: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 156,
};

// =============================
// Tool 1: Получить курс валюты
// =============================
server.tool(
  "get_rate",
  "Получить курс указанной валюты к доллару США",
  { currency: z.string().describe("Например: USD, EUR, GBP, JPY") },
  async ({ currency }) => {
    const value = rates[currency.toUpperCase()];
    if (!value) {
      return {
        content: [
          {
            type: "text",
            text: `Unknown currency: ${currency}. Try USD, EUR, GBP, JPY`,
          },
        ],
      };
    }

    return {
      content: [
        { type: "text", text: `1 USD = ${value} ${currency.toUpperCase()}` },
      ],
    };
  }
);

// =============================
// Tool 2: Конвертер валют
// =============================
server.tool(
  "convert",
  "Конвертировать сумму денег из одной валюты в другую",
  {
    from: z.string().describe("Исходная валюта"),
    to: z.string().describe("Целевая валюта"),
    amount: z.number().describe("Сумма"),
  },
  async ({ from, to, amount }) => {
    const r1 = rates[from.toUpperCase()];
    const r2 = rates[to.toUpperCase()];

    if (!r1 || !r2) {
      return {
        content: [
          {
            type: "text",
            text: "Invalid currency. Available: USD, EUR, GBP, JPY",
          },
        ],
      };
    }

    const usd = amount / r1;
    const result = usd * r2;

    return {
      content: [
        {
          type: "text",
          text: `${amount} ${from.toUpperCase()} = ${result.toFixed(
            2
          )} ${to.toUpperCase()}`,
        },
      ],
    };
  }
);

// Запуск транспорта
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Currency MCP Server running on stdio");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
