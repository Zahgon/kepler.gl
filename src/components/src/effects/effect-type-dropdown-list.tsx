// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback} from 'react';
import styled from 'styled-components';
import classNames from 'classnames';

import {classList} from '../common/item-selector/dropdown-list';

export type EffectTypeDropdownListItem = {
  type: string;
  name: string;
  description?: string;
  disabled: boolean;
};

export type EffectTypeDropdownListProps = {
  onOptionSelected: (string) => void;
  options: EffectTypeDropdownListItem[];
  selectedItems: EffectTypeDropdownListItem[];
  selectionIndex: number;
  customListItemComponent: React.FC<{value: EffectTypeDropdownListItem; isTile?: boolean}>;
};

const DropdownListWrapper = styled.div`
  ${props => { throw new Error("STUB"); }};
  background-color: ${props => { throw new Error("STUB"); }};
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  padding: 24px 0 12px 0;
  max-height: 430px;
  justify-content: center;
`;

const StyledDropdownListItem = styled.div`
  margin: 0px 4px 8px 4px;

  &.disabled {
    pointer-events: none;
    opacity: 0.3;
  }

  &:hover {
    cursor: pointer;
    .effect-type-selector__item__label {
      color: ${props => { throw new Error("STUB"); }};
    }
  }
`;

export function EffectTypeDropdownListFactory() {
    throw new Error("STUB");
}

export default EffectTypeDropdownListFactory;
