// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useState} from 'react';
import styled from 'styled-components';

import {getFieldFormatLabels} from '@kepler.gl/utils';
import {ALL_FIELD_TYPES, TooltipFormat} from '@kepler.gl/constants';
import {ColMeta, ColMetaProps} from '@kepler.gl/types';

import {InputLight} from '../../common/styled-components';
import {FormatterDropdown} from './option-dropdown';

const StyledConfigPanel = styled.div`
  background-color: ${props => { throw new Error("STUB"); }};
  box-shadow: 0 10px 18px 0 rgb(0 0 0 / 36%);
  flex-grow: 1;
`;
const StyledConfigPanelContent = styled.div`
  padding: 20px;
  min-width: 230px;
  max-height: 400px;
  overflow: overlay;
`;

const StyledTableConfigGroup = styled.div`
  margin-bottom: 10px;
  display: flex;
  align-items: center;

  input {
    cursor: pointer !important;
    width: 184px;
    height: 22px;
  }
`;

export type DataTableConfigProps = {
  title: string;
  id: string;
  defaultFormat: string;
  options: TooltipFormat[];
  columns: {name: string}[];
  colMeta: ColMeta;
  setColumnDisplayFormat: (formats: {[key: string]: string}) => void;
  onClose: () => void;
};

export const NumberFormatConfig: React.FC<DataTableConfigProps> = ({
  title,
  id,
  defaultFormat,
  options,
  columns,
  setColumnDisplayFormat,
  onClose
}: DataTableConfigProps) => {
    throw new Error("STUB");
};

function DataTableConfigFactory() {
    throw new Error("STUB");
}

export default DataTableConfigFactory;
