// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import * as arrow from 'apache-arrow';
import React, {useCallback, useState, useEffect, useRef} from 'react';
import {useDispatch} from 'react-redux';
import styled from 'styled-components';
import {Panel, PanelGroup, PanelResizeHandle} from 'react-resizable-panels';

import {addDataToMap} from '@kepler.gl/actions';
import {generateHashId} from '@kepler.gl/common-utils';
import {Button, FileDrop, IconButton, Icons, LoadingSpinner, Tooltip} from '@kepler.gl/components';
import {arrowSchemaToFields} from '@kepler.gl/processors';
import {sidePanelBg, panelBorderColor} from '@kepler.gl/styles';
import {isAppleDevice, getApplicationConfig} from '@kepler.gl/utils';

import MonacoEditor from './monaco-editor';
import {SchemaPanel, SchemaSuggestion} from './schema-panel';
import {PreviewDataPanel, QueryResult} from './preview-data-panel';

import {
  castDuckDBTypesForKepler,
  getDuckDBColumnTypes,
  getDuckDBColumnTypesMap,
  setGeoArrowWKBExtension,
  splitSqlStatements,
  checkIsSelectQuery,
  removeSQLComments,
  tableFromFile,
  SUPPORTED_DUCKDB_DROP_EXTENSIONS
} from '../table/duckdb-table-utils';

const StyledSqlPanel = styled.div`
  display: flex;
  height: 100%;
  background-color: ${sidePanelBg};
  border-left: 1px solid #333;
`;

const StyledSqlActions = styled.div`
  flex: 0 0 50px;
  display: flex;
  padding-top: 12px;
  align-items: center;
  flex-direction: column;
  justify-content: flex-start;
  border-bottom: 1px solid #333;
`;

const StyledSqlEditor = styled.div`
  display: flex;
  flex-direction: row;
  flex: 1;
  min-width: 0; // Prevents flex child from overflowing
  height: 100%;
`;

const StyledEditorPanel = styled.div`
  background-color: ${sidePanelBg};
  display: flex;
  height: 100%;
  flex-direction: row;
  gap: 5px;
  flex-grow: 1;
`;

const StyledDataPanel = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: white;
`;

const StyledEditor = styled.div<{isRunning: boolean}>`
  display: flex;
  padding: 12px 12px 12px 0;
  background-color: rgb(30, 30, 30);
  opacity: ${props => { throw new Error("STUB"); }};
  width: 100%;
  height: 100%;
  min-height: 0; // Prevents flex child from overflowing
`;

const StyledResultActions = styled.div`
  background-color: white;
  padding: 2px 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
`;

const StyledResizeHandle = styled(PanelResizeHandle)`
  background-color: ${panelBorderColor};
  width: 4px;
  cursor: col-resize;

  &:hover {
    background-color: #555;
  }
`;

const StyledVerticalResizeHandle = styled(PanelResizeHandle)`
  background-color: ${panelBorderColor};
  height: 4px;
  cursor: row-resize;

  &:hover {
    background-color: #555;
  }
`;

const StyledLoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
`;

const StyledErrorContainer = styled.pre`
  padding: 12px;
  color: red;
  font-size: 12px;
  background-color: ${sidePanelBg};
  height: 100%;
  overflow: auto;
`;

interface StyledDragPanelProps {
  dragOver?: boolean;
}

const StyledFileDropArea = styled(FileDrop)<StyledDragPanelProps>`
  height: 100%;
  border-width: 1px;
  border: 1px ${props => { throw new Error("STUB"); }}
    ${props => { throw new Error("STUB"); }};
  .file-drop-target {
    height: 100%;
  }
`;

type SqlPanelProps = {
  initialSql?: string;
};

const SCHEMA_PANEL_STYLE = {overflow: 'auto'};

export const SqlPanel: React.FC<SqlPanelProps> = ({initialSql = ''}) => {
    throw new Error("STUB");
};
