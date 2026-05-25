// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import moment from 'moment-timezone';
import styled, {withTheme} from 'styled-components';

import {DEFAULT_TIMEZONE} from '@kepler.gl/constants';

import ItemSelector from '../common/item-selector/item-selector';

const getValue = op => op?.name || DEFAULT_TIMEZONE;

export type TimezoneSelectorProps = {
  selected?: string;
  options?: {name: string}[];
  onSelect: (string) => void;
  theme?: any;
};

const StyledItemSelector = styled(ItemSelector)`
  .item-selector__dropdown {
    padding-left: 30px;
    border-radius: 4px;
  }
  .active {
    border-color: ${props => { throw new Error("STUB"); }};
    border-radius: 4px 4px 0px 0px !important;
  }
`;

const defaultTimezones = moment.tz.names().map(name => {
    throw new Error("STUB");
});

function TimezoneSelectorFactory() {
    throw new Error("STUB");
}

export default TimezoneSelectorFactory;
