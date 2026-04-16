import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// === Инициализация MCP-сервера ===
const server = new McpServer({
  name: "library-lab",
  version: "1.0.0",
});

// === Мок-база книг ===
const BOOKS = [
  { title: "The Hobbit", author: "J.R.R. Tolkien" },
  { title: "War and Peace", author: "Leo Tolstoy" },
  { title: "1984", author: "George Orwell" }
];

// === 1. find_book ===
server.tool(
  "find_book",
  "Найти книгу по точному названию",
  { title: z.any() },
  async ({ title }: { title: any }) => {
    if (title == null) {
      throw new Error("Invalid params: title is required");
    }

    const titleStr = String(title).trim();
    if (!titleStr) {
      throw new Error("Invalid params: title cannot be empty");
    }

    const normalized = titleStr.toLowerCase();
    const book = BOOKS.find(b => b.title.toLowerCase() === normalized);

    return {
      content: [
        {
          type: "text",
          text: book
            ? `Found: ${book.title} — ${book.author}`
            : `Book not found: ${titleStr}`
        }
      ]
    };
  }
);

// === 2. list_books ===
server.tool(
  "list_books",
  "Вывести список всех доступных книг",
  {},
  async () => {
    const list = BOOKS.map(b => `${b.title} — ${b.author}`).join("\n");
    return { content: [{ type: "text", text: list }] };
  }
);

// === 3. check_availability ===
server.tool(
  "check_availability",
  "Проверить наличие книг по частичному названию",
  { query: z.any() },
  async ({ query }: { query: any }) => {
    if (query == null) {
      throw new Error("Invalid params: query is required");
    }

    const qStr = String(query).trim();
    if (!qStr) {
      throw new Error("Invalid params: query cannot be empty");
    }

    const normalized = qStr.toLowerCase();
    const matches = BOOKS.filter(b => b.title.toLowerCase().includes(normalized));

    if (matches.length === 0) {
      return { content: [{ type: "text", text: `No books found matching "${qStr}"` }] };
    }

    const result = matches.map(b => `${b.title} — ${b.author}`).join("\n");
    return { content: [{ type: "text", text: result }] };
  }
);

// === Запуск MCP-сервера через stdio ===
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Library MCP Server running on stdio");
}

main().catch(err => {
  console.error("Fatal error:", err);
  process.exit(1);
});
