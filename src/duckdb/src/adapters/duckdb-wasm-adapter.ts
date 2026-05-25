// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import * as arrow from 'apache-arrow';
import * as duckdb from '@duckdb/duckdb-wasm';
import {AsyncDuckDB, DuckDBConfig, AsyncDuckDBConnection} from '@duckdb/duckdb-wasm';

import {DatabaseAdapter, DatabaseConnection} from '@kepler.gl/utils';

import {logElapsedTime} from '../utils/perf';

class Connection implements DatabaseConnection {
  private connection: AsyncDuckDBConnection;

  constructor(connection: AsyncDuckDBConnection) {
    this.connection = connection;
  }

  async query(statement: string): Promise<arrow.Table> {
    return this.connection.query(statement);
  }

  async insertArrowTable(arrowTable: arrow.Table, params: {name: string}): Promise<void> {
    await this.connection.insertArrowTable(arrowTable, params);
  }

  async close() {
    await this.connection.close();
  }
}

type DuckDBWasmAdapterProps =
  | {
      debug?: boolean;
      config?: DuckDBConfig;
    }
  | Promise<AsyncDuckDB>;

export class DuckDBWasmAdapter implements DatabaseAdapter {
  private duckDB: Promise<AsyncDuckDB>;

  constructor(options: DuckDBWasmAdapterProps) {
      throw new Error("STUB");
  }

  async connect() {
    const db = await this.duckDB;
    const c = await db.connect();
    return new Connection(c);
  }

  async registerFileText(filename: string, content) {
    const db = await this.duckDB;
    await db.registerFileText(filename, content);
  }

  async registerFileHandle(
    name: string,
    handle: any,
    protocol: duckdb.DuckDBDataProtocol,
    directIO: boolean
  ): Promise<void> {
    const db = await this.duckDB;
    await db.registerFileHandle(name, handle, protocol, directIO);
  }
}

/**
 * Initialize DuckDB with a browser-specific Wasm bundle.
 */
const initializeDuckDbWasm = async (
  config?: DuckDBConfig,
  debug?: boolean
): Promise<AsyncDuckDB> => {
    throw new Error("STUB");
};
