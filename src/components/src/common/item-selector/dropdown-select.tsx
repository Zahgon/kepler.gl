// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {ComponentType} from 'react';
import styled from 'styled-components';

import {notNullorUndefined} from '@kepler.gl/common-utils';
import {FormattedMessage} from '@kepler.gl/localization';

import {ArrowDown, Delete} from '../icons';
import {ListItem} from './dropdown-list';
import {shouldForwardProp} from '../styled-components';

export type ListItemProps<Option> = {
  value: Option;
  displayOption: (opt: Option) => string;
  light: boolean;
  disabled: boolean;
};

export type DropdownSelectProps<Option> = {
  className?: string;
  displayOption?: string | ((opt: Option) => string);
  disabled?: boolean;
  onClick: (e: React.MouseEvent) => void;
  inputTheme?: string;
  error?: boolean;
  size?: string;
  value: Option;
  placeholder?: string;
  erasable?: boolean;
  showArrow?: boolean;
  onErase?: (e: React.MouseEvent) => void;
  showDropdown: (e: React.MouseEvent) => void;
  DropDownLineItemRenderComponent?: ComponentType<ListItemProps<Option>>;
};

export const StyledDropdownSelect = styled.div
  .withConfig({shouldForwardProp})
  .attrs<{className?: string}>({
    className: 'item-selector__dropdown'
  })<{
  size: DropdownSelectProps<any>['size'];
  inputTheme: DropdownSelectProps<any>['inputTheme'];
}>`
  ${props =>
    { throw new Error("STUB"); }};

  height: ${props =>
    { throw new Error("STUB"); }};

  .list__item__anchor {
    ${props => { throw new Error("STUB"); }};
  }
`;

export const DropdownSelectValue = styled.span.withConfig({shouldForwardProp})<{
  inputTheme: DropdownSelectProps<any>['inputTheme'];
  hasPlaceholder: boolean;
}>`
  color: ${props =>
    { throw new Error("STUB"); }};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  .list__item {
    ${props =>
      { throw new Error("STUB"); }};
  }

  .list__item__anchor {
    ${props =>
      { throw new Error("STUB"); }};
  }
`;

const DropdownSelectActionRight = styled.div`
  margin-right: 2px;
  display: flex;
  color: ${props => { throw new Error("STUB"); }};

  &:hover {
    color: ${props => { throw new Error("STUB"); }};
  }
`;

function DropdownSelect<Option>({
  // dropdownSelectProps,
  className,
  displayOption,
  disabled,
  onClick,
  inputTheme,
  size,
  value,
  placeholder,
  erasable,
  showArrow,
  onErase,
  showDropdown,
  DropDownLineItemRenderComponent = ListItem
}: DropdownSelectProps<Option>): JSX.Element {
    throw new Error("STUB");
}

export default DropdownSelect;
