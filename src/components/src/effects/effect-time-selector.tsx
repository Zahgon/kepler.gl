// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo, useCallback} from 'react';
import styled, {withTheme} from 'styled-components';
import classNames from 'classnames';
import moment from 'moment-timezone';

import ItemSelector from '../common/item-selector/item-selector';
import {StyledTimePicker} from '../common/styled-components';
import {classList} from '../common/item-selector/dropdown-list';

const HEADER_ITEM_ID = 'HEADER_ITEM_ID';

export type EffectTimeSelectorProps = {
  value: string;
  onChange: (string) => void;
  theme?: any;
};

const StyledEffectTimeSelector = styled.div`
  .item-selector {
    background-color: transparent;
  }
  .item-selector .item-selector__dropdown {
    padding: 0px;
    width: 110px;
    height: 30px;
  }
  border: 1px solid ${props => { throw new Error("STUB"); }};
  border-radius: 4px;
  &:hover {
    border: 1px solid ${props => { throw new Error("STUB"); }};
  }
  .active {
    border: 1px solid ${props => { throw new Error("STUB"); }};
    border-radius: 4px 4px 0px 0px;
  }
`;

const StyledLabel = styled.div`
  color: ${props => { throw new Error("STUB"); }};
  font-size: ${props => { throw new Error("STUB"); }};
  height: 13px;
  display: flex;
  align-items: center;
`;

const DropdownListWrapper = styled.div`
  ${props => { throw new Error("STUB"); }};
  background-color: ${props => { throw new Error("STUB"); }};
  display: flex;
  flex-wrap: wrap;
  padding: 0px;
  max-height: 160px;
  border-radius: 0px 0px 4px 4px;
`;

const StyledDropdownListItem = styled.div`
  padding: 10px 5px 9px 10px;
  width: 100%;
  &:hover {
    background-color: ${props => { throw new Error("STUB"); }};
    cursor: pointer;
  }
`;

// Generate time options for the dropdown with 30 min intervals.
const timeOptions = (() => {
    throw new Error("STUB");
})();

const getDisplayOption = op => { throw new Error("STUB"); };
const getOptionValue = op => { throw new Error("STUB"); };

/**
 * A component to render TimePicker as the header for the dropdown component.
 */
const EffectTimeListItem = ({value}) => {
    throw new Error("STUB");
};

const EffectTimeDropdownList = ({
  onOptionSelected,
  options,
  selectionIndex,
  customListItemComponent
}) => {
    throw new Error("STUB");
};

EffectTimeSelectorFactory.deps = [];

function EffectTimeSelectorFactory() {
    throw new Error("STUB");
}

export default EffectTimeSelectorFactory;
