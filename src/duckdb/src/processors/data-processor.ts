// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import * as arrow from 'apache-arrow';
import normalize from '@mapbox/geojson-normalize';

import {
  getSampleForTypeAnalyze,
  getFieldsFromData,
  generateHashId,
  notNullorUndefined
} from '@kepler.gl/common-utils';
import {ProtoDatasetField} from '@kepler.gl/types';
import {ALL_FIELD_TYPES, GUIDES_FILE_FORMAT_DOC} from '@kepler.gl/constants';
import {processKeplerglJSON} from '@kepler.gl/processors';
import {getApplicationConfig} from '@kepler.gl/utils';

export const CSV_NULLS = /^(null|NULL|Null|NaN|\/N||)$/;

type RowsAsArray = any[][];
type RowsAsObject = Record<string, unknown>[];
type RowData = RowsAsArray | RowsAsObject;

export type ProcessorResult = {
  cols?: arrow.Vector[];
  rows: RowData;
  fields: ProtoDatasetField[];
};

enum COLUMN_TYPES {
  GEOMETRY = 'GEOMETRY',
  BOOLEAN = 'BOOLEAN',
  INTEGER = 'INTEGER',
  FLOAT = 'FLOAT',
  TIME = 'TIME',
  DATE = 'DATE',
  TIMESTAMP = 'TIMESTAMP',
  VARCHAR = 'VARCHAR'
}
// https://duckdb.org/docs/data/csv/auto_detection.html#type-detection
export const COLUMN_TYPES_PRIORITIES = [
  'GEOMETRY',
  'BOOLEAN',
  'INTEGER',
  'FLOAT',
  'TIME',
  'DATE',
  'TIMESTAMP',
  'VARCHAR'
];

export function columnTypeToFieldType(columnType: string): string | null {
    throw new Error("STUB");
}

export function fieldTypeToColumnType(fieldType: string): string | null {
    throw new Error("STUB");
}

/*
 * Process uploaded exported Keplergl json map.
 * We need to populate field with proper DuckDb compatible type.
 */
// TODO: merge with logic from processCsvRowObject. Different formats: [[]] vs [{}]
export async function processKeplerglJSONforDuckDb(
  keplerJson
): Promise<ReturnType<typeof processKeplerglJSON>> {
    throw new Error("STUB");
}

/*
 * Process uploaded csv returned by loaders.gl as row object and string value
 */
export async function processCsvRowObject(
  rawData: Record<string, string | null>[]
): Promise<ProcessorResult> {
    throw new Error("STUB");
}

function cleanUpFalsyCsvValue(rows: RowData): void {
  const re = new RegExp(CSV_NULLS, 'g');
  for (let i = 0; i < rows.length; i++) {
    Object.keys(rows[i]).forEach(key => {
        throw new Error("STUB");
    });
  }
}

// align type analyzer types with DuckDB csv auto detected column types
export function consolidateFieldTypes(fields, schema) {
    throw new Error("STUB");
}

function toCSVRow(row: unknown[]): string {
    throw new Error("STUB");
}

// Use DucckDB to detect csv column schema
async function sniffCsvSchema(sample: RowData) {
    throw new Error("STUB");
}

export function processGeojson(rawData: unknown): ProcessorResult {
  const normalizedGeojson = normalize(rawData);

  if (!normalizedGeojson || !Array.isArray(normalizedGeojson.features)) {
    const error = new Error(
      `Read File Failed: File is not a valid GeoJSON. Read more about [supported file format](${GUIDES_FILE_FORMAT_DOC})`
    );
    throw error;
  }

  // @ts-expect-error Don't pass empty fields, as duck db outputs an empty dataset
  return {
    rows: normalizedGeojson
    // TODO get fields to preserve field names?
    // fields: []
  };
}

/**
 * A utility function to extend existing fields with native DuckDB column type.
 * @param fields Array of fields to extend.
 * @param typeOverrides An optional mapping of DuckDB column types to override.
 * @returns An array of fields with the DuckDB column type extended.
 */
export function extendFieldsWithDuckDBColumnType(
  fields: ProtoDatasetField[],
  typeOverrides: Record<string, string>
): Promise<ProtoDatasetField[]> {
    throw new Error("STUB");
}
