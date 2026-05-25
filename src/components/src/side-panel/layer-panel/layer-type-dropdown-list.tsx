// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, MouseEvent} from 'react';
import styled from 'styled-components';
import classNames from 'classnames';
import {classList} from '../../common/item-selector/dropdown-list';

export type LayerTypeOption = {
  disabled?: boolean;
  id: string;
  label: string;
  icon: React.ElementType;
};

type LayerTypeDropdownListProps = {
  onOptionSelected: (
    value: {
      icon: React.ElementType;
      label: string;
    },
    e: MouseEvent
  ) => void;
  options: LayerTypeOption[];
  selectedItems: LayerTypeOption[];
  selectionIndex: number | null;
  customListItemComponent: React.FC<{value: LayerTypeOption; isTile?: boolean}>;
};

const DropdownListWrapper = styled.div`
  ${props => { throw new Error("STUB"); }};
  background-color: ${props => { throw new Error("STUB"); }};
  border-top: 1px solid ${props => { throw new Error("STUB"); }};
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  padding: ${props => { throw new Error("STUB"); }}px 0 0 ${props => { throw new Error("STUB"); }}px;
`;

const StyledDropdownListItem = styled.div`
  padding-bottom: ${props => { throw new Error("STUB"); }}px;
  padding-right: ${props => { throw new Error("STUB"); }}px;

  &.disabled {
    pointer-events: none;
    opacity: 0.3;
  }

  &.selected {
    .layer-type-selector__item__icon {
      border: 1px solid #caf2f4;
    }
  }

  &:hover,
  &.selected {
    cursor: pointer;
    .layer-type-selector__item__icon {
      color: ${props => { throw new Error("STUB"); }};
    }

    .layer-type-selector__item__label {
      color: ${props => { throw new Error("STUB"); }};
    }
  }
`;

export function LayerTypeDropdownListFactory() {
    throw new Error("STUB");
}

export default LayerTypeDropdownListFactory;
