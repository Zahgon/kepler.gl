// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import classnames from 'classnames';
import React, {Component, ComponentType} from 'react';
import styled from 'styled-components';
import {createSelector} from 'reselect';

import {Field, TooltipField} from '@kepler.gl/types';
import {notNullorUndefined, toArray} from '@kepler.gl/common-utils';

import ItemSelector from './item-selector/item-selector';
import {classList} from './item-selector/dropdown-list';
import FieldTokenFactory from '../common/field-token';

const defaultDisplayOption = (d: Field) => { throw new Error("STUB"); };
const defaultValueOption = (d: Field) => { throw new Error("STUB"); };

const StyledToken = styled.div`
  display: inline-block;
  margin: 0 ${props => { throw new Error("STUB"); }}px 0 0;
`;
const StyledFieldListItem = styled.div`
  line-height: 0;
  display: flex;
  flex-direction: row;
  align-items: center;
`;
const StyledFieldSelector = styled.div`
  .item-selector__dropdown {
    // smaller padding on the side to accomodate field token
    padding: 0 6px;
  }
`;
export type FieldListItemFactoryProps = {
  value: Field;
  displayOption: (field: Field) => string;
};

FieldListItemFactoryFactory.deps = [FieldTokenFactory];
// custom list Item
export function FieldListItemFactoryFactory(FieldToken) {
  const FieldListItemFactory = (showToken = true) => {
      throw new Error("STUB");
  };
  return FieldListItemFactory;
}

const SuggestedFieldHeader = () => { throw new Error("STUB"); };

export type MinimalField = {name: string; displayName: string; format: string; type?: string};
export type FieldType = string | TooltipField | Field;
export type FieldValue = string | {name: string} | string[] | {name: string}[];

export type FieldSelectorProps<Option extends MinimalField> = {
  id?: string;
  fields: Option[];
  onSelect: (
    items:
      | ReadonlyArray<string | number | boolean | object>
      | string
      | number
      | boolean
      | object
      | null
  ) => void;
  value?: FieldValue | null;
  filterFieldTypes?: string | string[];
  inputTheme?: string;
  placement?: string;
  placeholder?: string;
  erasable?: boolean;
  disabled?: boolean;
  error?: boolean;
  multiSelect?: boolean;
  closeOnSelect?: boolean;
  showToken?: boolean;
  suggested?: Option[] | null;
  CustomChickletComponent?: ComponentType<any>;
  size?: string;
  reorderItems?: (newOrder: any) => void;
  className?: string;
};

function noop() {
    throw new Error("STUB");
}
function FieldSelectorFactory(
  FieldListItemFactory: ReturnType<typeof FieldListItemFactoryFactory>
): ComponentType<FieldSelectorProps<MinimalField>> {
    throw new Error("STUB");
}

FieldSelectorFactory.deps = [FieldListItemFactoryFactory];
export default FieldSelectorFactory;
