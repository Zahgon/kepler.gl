// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {Fragment, useCallback, useMemo} from 'react';
import styled from 'styled-components';

import {
  PanelHeaderContent,
  PanelLabel,
  StyledPanelHeader,
  PanelContent
} from '../../common/styled-components';
import Checkbox from '../../common/checkbox';
import {MinimalField} from '../../common/field-selector';
import PanelHeaderActionFactory from '../panel-header-action';
import LayerColumnConfigFactory from './layer-column-config';
import {FormattedMessage} from '@kepler.gl/localization';
import {Layer, LayerInfoModal, LayerBaseConfig} from '@kepler.gl/layers';
import {SupportedColumnMode, FieldPair, LayerColumns} from '@kepler.gl/types';
import {BaseComponentProps} from '../../types';

import {Help} from '../../common/icons';

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

const Separator = styled(({children, className}: BaseComponentProps) => { throw new Error("STUB"); })`
  display: flex;
  flex-direction: row;
  & > * + * {
    margin-left: 10px;
  }
  & > .separator-line-cell {
    display: flex;
    flex-grow: 1;
    align-items: center;
  }
  & > .separator-content {
    color: ${props => { throw new Error("STUB"); }};
  }
  & > .separator-line-cell > .separator-line {
    display: flex;
    border-bottom: 1px solid ${props => { throw new Error("STUB"); }};
    width: 100%;
    line-height: 1px;
    height: 1px;
  }
`;

const ConfigPanesContainer = styled.div`
  display: flex;
  flex-direction: column;
  & > * + * {
    margin-top: 10px;
  }
  fieldset {
    border: 1px solid ${props => { throw new Error("STUB"); }};
    margin: 0;
  }
  legend {
    display: flex;
    label {
      color: ${props => { throw new Error("STUB"); }};
    }
  }
`;

interface FieldOption extends MinimalField {
  fieldIdx: number;
}
export type SupportedColumnModeConfig = {
  key: string;
  label: string;
  columns: LayerColumns;
};
export type ColumnModeConfigProps = {
  supportedColumnModes: SupportedColumnMode[] | null;
  selectedColumnMode?: string;
  id: string;
  columns: LayerColumns;
  renderColumnConfig: (
    mode: {key: string; label: string; columns: any},
    selected: boolean
  ) => JSX.Element;
  selectColumnMode: (mode: SupportedColumnModeConfig) => void;
  getHelpHandler?: (mode: SupportedColumnModeConfig) => (() => void) | null;
};

ColumnModeConfigFactory.deps = [PanelHeaderActionFactory];

export function ColumnModeConfigFactory(
  PanelHeaderAction: ReturnType<typeof PanelHeaderActionFactory>
) {
  const ColumnModeConfig: React.FC<ColumnModeConfigProps> = ({
    id,
    supportedColumnModes,
    selectedColumnMode,
    columns,
    renderColumnConfig,
    selectColumnMode,
    getHelpHandler = () => { throw new Error("STUB"); }
  }: ColumnModeConfigProps) => {
      throw new Error("STUB");
  };

  return ColumnModeConfig;
}

export type LayerColumnModeConfigProps = {
  layer: Layer;
  layerConfig: LayerBaseConfig;
  supportedColumnModes: SupportedColumnMode[] | null;
  id: string;
  fields: FieldOption[];
  fieldPairs?: FieldPair[];
  openModal: (l: LayerInfoModal) => void;
  updateLayerConfig: (config: Partial<LayerBaseConfig>) => void;
  updateLayerType: (type: string) => void;
};

LayerColumnModeConfigFactory.deps = [LayerColumnConfigFactory, ColumnModeConfigFactory];

function LayerColumnModeConfigFactory(
  LayerColumnConfig: ReturnType<typeof LayerColumnConfigFactory>,
  ColumnModeConfig: ReturnType<typeof ColumnModeConfigFactory>
) {
  const LayerColumnModeConfig = ({
    id,
    layer,
    supportedColumnModes,
    layerConfig,
    fields,
    fieldPairs,
    openModal,
    updateLayerConfig
  }: LayerColumnModeConfigProps) => {
      throw new Error("STUB");
  };

  return LayerColumnModeConfig;
}

export default LayerColumnModeConfigFactory;
