// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useEffect, useState} from 'react';
import {useSelector} from 'react-redux';
import styled from 'styled-components';

import {LoadingSpinner, Icons} from '@kepler.gl/components';
import {arrowSchemaToFields} from '@kepler.gl/processors';
import {VisState} from '@kepler.gl/schemas';
import {getApplicationConfig, DatabaseConnection} from '@kepler.gl/utils';

import {Tree, DatasetNode, ColumnNode, TreeNodeData} from './tree';
import {getDuckDBColumnTypes, getDuckDBColumnTypesMap} from '../table/duckdb-table-utils';

// TODO note that demo state is available in demo-app, but not when add modules to dependencies in a custom map
type State = {
  demo?: {
    keplerGl: {
      map: {
        visState: VisState;
      };
    };
  };
};

const StyledSchemaPanel = styled.div`
  color: ${props => { throw new Error("STUB"); }};
  font-size: 12px;
  padding: 12px;
  font-family: ${props => { throw new Error("STUB"); }};
  height: 100%;
`;

const StyledLoadingSpinnerWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
`;

async function getColumnSchema(connection: DatabaseConnection, tableName: string) {
  const columnResult = await connection.query(`Select * from '${tableName}' LIMIT 1;`);

  const columnDescribe = await getDuckDBColumnTypes(connection, tableName);
  const keplerFields = arrowSchemaToFields(columnResult, getDuckDBColumnTypesMap(columnDescribe));

  return {
    key: tableName,
    object: {
      type: 'dataset',
      tableName: tableName
    },
    children: columnResult.schema.fields.map((field, fieldIndex) => {
        throw new Error("STUB");
    })
  };
}

export type SchemaSuggestion = {column_name: string; table_name: string};

function getSchemaSuggestion(result: {key: string; children: {key: string}[]}[]) {
  return result.reduce((accu, data) => {
      throw new Error("STUB");
  }, [] as SchemaSuggestion[]);
}

type SchemaPanelProps = {
  setTableSchema: (tableSchema: SchemaSuggestion[]) => void;
  droppedFile: File | null;
  schemaUpdateTrigger: number;
};

const StyledSchemaPanelDropMessage = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  flex-direction: column;
  text-align: center;

  div {
    margin: 5px;
  }
  .header {
    font-size: 15px;
  }
  .bold {
    font-weight: 700;
  }
`;

const StyledAddIcon = styled(Icons.Add)`
  display: inline;
  margin-top: -3px;
`;

export const SchemaPanelDropMessage = () => {
    throw new Error("STUB");
};

export const SchemaPanel = ({
  setTableSchema,
  droppedFile,
  schemaUpdateTrigger
}: SchemaPanelProps) => {
    throw new Error("STUB");
};
