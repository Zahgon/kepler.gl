// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import * as arrow from 'apache-arrow';
import React, {useCallback, useMemo, useState, CSSProperties} from 'react';
import {withTheme} from 'styled-components';

import {DataTable, renderedSize} from '@kepler.gl/components';
import {arrowSchemaToFields} from '@kepler.gl/processors';
import {parseFieldValue, createDataContainer, DataForm} from '@kepler.gl/utils';

type BaseComponentProps = {
  className?: string;
  style?: CSSProperties;
};

const DEFAULT_ROWS_TO_CALCULATE_PREVIEW = 100;
// min Cellsize should take into account option button and field token
const minCellSize = 80;
// option buttons and field token
const optionButtonWidth = 20;
const pinButton = 20;
const cellPadding = 20;

export type ColMeta = {
  [key: string]: {
    colIdx: number;
    name: string;
    displayName: string;
    type: string;
  };
};

export type DataTableStyle = {
  minCellSize?: number;
  cellPadding?: number;
  fontSize?: number;
  font?: string;
  optionsButton?: number;
};

export type QueryResult = {
  table: arrow.Table;
  tableDuckDBTypes: Record<string, string>;
};

export type PreviewDataPanelProps = BaseComponentProps & {
  result: QueryResult;
  rowsToCalculatePreview?: number;
  theme?: any;
  setColumnDisplayFormat?: (formats: {[key: string]: string}) => void;
  defaultPinnedColumns?: string[];
  dataTableStyle: DataTableStyle;
  onAddResultToMap: (result: QueryResult) => void;
};

const PreviewDataPanelWOTheme: React.FC<PreviewDataPanelProps> = ({
  result,
  rowsToCalculatePreview = DEFAULT_ROWS_TO_CALCULATE_PREVIEW,
  defaultPinnedColumns = [],
  theme
}) => {
    throw new Error("STUB");
};

export const PreviewDataPanel = withTheme(
  PreviewDataPanelWOTheme
) as React.FC<PreviewDataPanelProps>;
