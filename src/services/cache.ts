import * as SQLite from "expo-sqlite";
import type { Item } from "../types";

// Cópia local do mural, usada quando a API não responde (modo offline).
let bancoAberto: Promise<SQLite.SQLiteDatabase> | null = null;

function abrirBanco() {
  if (!bancoAberto) {
    bancoAberto = (async () => {
      const banco = await SQLite.openDatabaseAsync("voltapramim.db");
      await banco.execAsync(
        "CREATE TABLE IF NOT EXISTS itens (id TEXT PRIMARY KEY NOT NULL, dados TEXT NOT NULL);",
      );
      return banco;
    })();
  }

  return bancoAberto;
}

export async function salvarMural(itens: Item[]) {
  const banco = await abrirBanco();

  await banco.withTransactionAsync(async () => {
    await banco.runAsync("DELETE FROM itens");

    for (const item of itens) {
      await banco.runAsync(
        "INSERT INTO itens (id, dados) VALUES (?, ?)",
        item.id,
        JSON.stringify(item),
      );
    }
  });
}

export async function lerMural(): Promise<Item[]> {
  const banco = await abrirBanco();
  const linhas = await banco.getAllAsync<{ dados: string }>(
    "SELECT dados FROM itens",
  );

  return linhas.map((linha) => JSON.parse(linha.dados) as Item);
}
