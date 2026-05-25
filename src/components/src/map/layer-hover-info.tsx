// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useEffect, useRef, useMemo} from 'react';
import styled from 'styled-components';
import truncate from 'lodash/truncate';
import {CompareType, Field, Merge, TooltipField} from '@kepler.gl/types';
import {CenterFlexbox} from '../common/styled-components';
import {Layers} from '../common/icons';
import PropTypes from 'prop-types';
import {notNullorUndefined} from '@kepler.gl/common-utils';
import {DataRow} from '@kepler.gl/utils';
import {Layer} from '@kepler.gl/layers';
import {
  AggregationLayerHoverData,
  LayerHoverProp,
  getTooltipDisplayDeltaValue,
  getTooltipDisplayValue
} from '@kepler.gl/reducers';
import {useIntl} from 'react-intl';
import {VisState} from '@kepler.gl/schemas';
import {capitalizeFirstLetter} from '@kepler.gl/utils';

export const StyledLayerName = styled(CenterFlexbox)`
  color: ${props => { throw new Error("STUB"); }};
  font-size: 12px;
  letter-spacing: 0.43px;
  text-transform: capitalize;

  svg {
    margin-right: 4px;
  }
`;

const StyledTable = styled.table`
  & .row__delta-value {
    text-align: right;
    margin-left: 6px;

    &.positive {
      color: ${props => { throw new Error("STUB"); }};
    }

    &.negative {
      color: ${props => { throw new Error("STUB"); }};
    }
  }
  & .row__name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  & .row__value {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: pre-line;
    max-width: 250px;
  }
`;

const StyledDivider = styled.div`
  // offset divider to reach popover edge
  margin-left: -14px;
  margin-right: -14px;
  border-bottom: 1px solid ${props => { throw new Error("STUB"); }};
`;

interface RowProps {
  name: string;
  value: string;
  deltaValue?: string | null;
  url?: string;
  isComparing?: boolean;
}

const TOOLTIP_VALUE_MAX_LENGTH = 256;

/**
 * Image component that cleans up resources on unmount to prevent memory leaks.
 * Revokes blob/object URLs and clears the image src to release memory.
 */
const TooltipImage: React.FC<{src: string}> = ({src}) => {
    throw new Error("STUB");
};

const Row: React.FC<RowProps> = ({name, value, deltaValue, url, isComparing}) => {
    throw new Error("STUB");
};

export type EntryInfoProps = Merge<LayerHoverProp, {fieldsToShow: TooltipField[]}>;

const EntryInfo: React.FC<EntryInfoProps> = ({fieldsToShow, ...props}) => { throw new Error("STUB"); };

export type EntryInfoRowProps = {
  data: LayerHoverProp['data'];
  fields: Field[];
  layer: Layer;
  primaryData?: LayerHoverProp['primaryData'];
  compareType?: CompareType;
  currentTime?: VisState['animationConfig']['currentTime'];
  item: TooltipField;
};

const EntryInfoRow: React.FC<EntryInfoRowProps> = ({
  layer,
  item,
  fields,
  data,
  primaryData,
  compareType,
  currentTime
}) => {
    throw new Error("STUB");
};

// TODO: supporting comparative value for aggregated cells as well
const CellInfo = ({
  fieldsToShow,
  data,
  layer
}: {
  data: AggregationLayerHoverData;
  fieldsToShow: TooltipField[];
  layer: Layer;
}) => {
    throw new Error("STUB");
};

const LayerHoverInfoFactory = () => {
    throw new Error("STUB");
};

export default LayerHoverInfoFactory;
