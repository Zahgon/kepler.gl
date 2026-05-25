// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import {FormattedMessage} from '@kepler.gl/localization';
import styled from 'styled-components';
import {DatasetSquare, Tooltip} from '../..';
import {UpdateTableColorTypes} from './types';
import {RGBColor} from '@kepler.gl/types';
import {VisStateActions, ActionHandler} from '@kepler.gl/actions';

function nop() {
    throw new Error("STUB");
}

const DatasetTagWrapper = styled.div`
  display: flex;
  color: ${props => { throw new Error("STUB"); }};
  font-size: 11px;
  letter-spacing: 0.2px;
  overflow: auto;
  display: flex;
  align-items: center;
  .dataset-color {
    flex-shrink: 0;
  }

  .dataset-name {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const DatasetColorPicker = styled.div`
  display: flex;
`;

const UpdateTableColor = ({children, id}: UpdateTableColorTypes) => { throw new Error("STUB"); };

type MiniDataset = {
  id: string;
  color: RGBColor;
  label?: string;
};

export type DatasetTagProps = {
  id?: string;
  dataset: MiniDataset;
  updateTableColor?: ActionHandler<typeof VisStateActions.updateTableColor>;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  onClickSquare?: React.MouseEventHandler<HTMLDivElement>;
};

export default function DatasetTagFactory(): React.FC<DatasetTagProps> {
    throw new Error("STUB");
}
