// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useMemo, useRef} from 'react';
import Editor, {OnChange, OnMount} from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
// import {tableSchema as DEFAULT_SCHEMA} from './table-schema';
import uniq from 'lodash/uniq';
import uniqBy from 'lodash/uniqBy';

const MONACO_OPTIONS: monaco.editor.IStandaloneEditorConstructionOptions = {
  minimap: {enabled: false},
  language: 'sql',
  contextmenu: false,
  renderLineHighlight: 'none',
  scrollBeyondLastLine: false,
  scrollbar: {alwaysConsumeMouseWheel: false},
  overviewRulerLanes: 0,
  automaticLayout: true,
  acceptSuggestionOnEnter: 'on',
  quickSuggestionsDelay: 400,
  matchOnWordStartOnly: false,
  tabCompletion: 'off',
  lineNumbers: 'off'
};

function parseSqlAndFindTableNameAndAliases(sql: string) {
  const regex = /\b(?:FROM|JOIN)\s+([^\s.]+(?:\.[^\s.]+)?)\s*(?:AS)?\s*([^\s,]+)?/gi;
  const tables: {table_name: string; alias: string}[] = [];

  while (true) {
    const match = regex.exec(sql);
    if (!match) {
      break;
    }
    const table_name = match[1];
    if (!/\(/.test(table_name)) {
      // exclude function calls
      let alias = match[2] as string | null;
      if (alias && /on|where|inner|left|right|join/.test(alias)) {
        alias = null;
      }
      tables.push({
        table_name,
        alias: alias || table_name
      });
    }
  }

  return tables;
}

interface MonacoEditorProps {
  code: string;
  isReadOnly?: boolean;
  onChange: OnChange;
  onRunQuery: () => void;
  tableSchema?: {table_name: string; column_name: string}[];
}

const MonacoEditor: React.FC<MonacoEditorProps> = ({
  onRunQuery,
  onChange,
  code,
  tableSchema,
  isReadOnly
}) => {
    throw new Error("STUB");
};

export default MonacoEditor;
