// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import styled, {withTheme} from 'styled-components';

import ItemSelector from '../common/item-selector/item-selector';
import EffectTypeDropdownListFactory from './effect-type-dropdown-list';
import EffectTypeListItemFactory, {DUMMY_ITEM_ID} from './effect-type-list-item';

export type EffectTypeSelectorProps = {
  options: {type: string; name: string; description?: string; disabled: boolean}[];
  onSelect: (type: any) => void;
  theme: any;
  onBlur?: () => void;
  onOpen?: () => void;
};

const DropdownWrapper = styled.div`
  border: 0;
  width: 100%;
  left: 0;
  z-index: ${props => { throw new Error("STUB"); }};
  width: 297px;
  margin-left: -194px;
  margin-top: 26px;

  .typeahead__input {
    border-color: ${props => { throw new Error("STUB"); }};
    border-radius: 4px 4px 0px 0px !important;
  }
  .typeahead__input_box {
    padding: 0px;
  }
  .typeahead__input_icon {
    top: 34px;
    right: 9px;
  }
`;

const StyledEffectTypeSelector = styled.div`
  .item-selector .item-selector__dropdown {
    padding: 4px 10px 4px 10px;
    width: fit-content;
    background-color: ${props => { throw new Error("STUB"); }};
    border-radius: ${props => { throw new Error("STUB"); }};
    font-size: ${props => { throw new Error("STUB"); }};
    border: none;

    &:hover {
      background-color: ${props => { throw new Error("STUB"); }};
    }

    .item-selector__dropdown__value {
      color: ${props => { throw new Error("STUB"); }};
    }
  }
`;

const getDisplayOption = op => { throw new Error("STUB"); };
const getOptionValue = op => { throw new Error("STUB"); };

EffectTypeSelectorFactory.deps = [EffectTypeListItemFactory, EffectTypeDropdownListFactory];

function EffectTypeSelectorFactory(EffectTypeListItem, EffectTypeDropdownList) {
    throw new Error("STUB");
}

export default EffectTypeSelectorFactory;
