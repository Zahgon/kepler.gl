// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback} from 'react';
import styled from 'styled-components';
import {injectIntl, IntlShape} from 'react-intl';
import {FormattedMessage} from '@kepler.gl/localization';

import {
  SidePanelSection,
  SBFlexboxNoMargin,
  Button,
  PanelLabel
} from '../../common/styled-components';
import DatasetTagFactory from '../common/dataset-tag';
import TooltipChickletFactory from './tooltip-config/tooltip-chicklet';
import Switch from '../../common/switch';
import ItemSelector from '../../common/item-selector/item-selector';
import {COMPARE_TYPES, GEOCODER_DATASET_NAME} from '@kepler.gl/constants';
import FieldSelectorFactory from '../../common/field-selector';
import KeplerTable, {Datasets} from '@kepler.gl/table';

const TooltipConfigWrapper = styled.div`
  .item-selector > div > div {
    overflow: visible;
  }
`;

const ButtonWrapper = styled.div`
  display: inherit;
  padding: 0;

  .button.clear-all {
    background: transparent;
    color: ${props => { throw new Error("STUB"); }};
    margin: 0 0 0 8px;
    padding: 0;

    &:hover {
      color: ${props => { throw new Error("STUB"); }};
    }
  }
`;

const CompareSwitchWrapper = styled.div`
  color: ${props => { throw new Error("STUB"); }};
  display: flex;
  font-size: ${props => { throw new Error("STUB"); }};
  justify-content: space-between;
  line-height: 11px;
  margin-bottom: 8px;
`;

type TooltipConfigProps = {
  config: {
    fieldsToShow: {
      [key: string]: {name: string; format: string | null}[];
    };
    compareMode: boolean;
    compareType: string | null;
  };
  onChange: (config: {
    fieldsToShow: {
      [key: string]: {name: string; format: string | null}[];
    };
    compareMode: boolean;
    compareType: string | null;
  }) => void;
  datasets: Datasets;
  intl: IntlShape;
  onDisplayFormatChange: (dataId, column, displayFormat) => void;
};

type DatasetTooltipConfigProps = {
  config: {
    fieldsToShow: {
      [key: string]: {name: string; format: string | null}[];
    };
    compareMode: boolean;
    compareType: string | null;
  };
  onChange: (config: {
    fieldsToShow: {
      [key: string]: {name: string; format: string | null}[];
    };
    compareMode: boolean;
    compareType: string | null;
  }) => void;
  dataset: KeplerTable;
  onDisplayFormatChange: (dataId, column, displayFormat) => void;
};

TooltipConfigFactory.deps = [DatasetTagFactory, FieldSelectorFactory];
function TooltipConfigFactory(
  DatasetTag: ReturnType<typeof DatasetTagFactory>,
  FieldSelector: ReturnType<typeof FieldSelectorFactory>
) {
    throw new Error("STUB");
}

export default TooltipConfigFactory;
