// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {MouseEventHandler, ReactNode, useMemo, useCallback} from 'react';

import styled, {IStyledComponent} from 'styled-components';
import {DndContext, DragOverlay, pointerWithin} from '@dnd-kit/core';
import {SortableContext, useSortable} from '@dnd-kit/sortable';
import {restrictToParentElement} from '@dnd-kit/modifiers';

import {FormattedMessage} from '@kepler.gl/localization';
import {arrayMove} from '@kepler.gl/common-utils';

import Delete from '../icons/delete';
import {BaseComponentProps} from '../../types';
import {shouldForwardProp} from '../styled-components';

export type ChickletButtonProps = BaseComponentProps & {
  $inputTheme?: string;
  ref?: (node: HTMLElement | null) => void;
};

export const ChickletButton: IStyledComponent<
  'web',
  ChickletButtonProps
> = styled.div<ChickletButtonProps>`
  background: ${props =>
    { throw new Error("STUB"); }};
  border-radius: 1px;
  color: ${props =>
    { throw new Error("STUB"); }};
  font-size: 11px;
  line-height: 20px;
  margin: 4px 10px 4px 3px;
  padding: 2px 6px;
  display: flex;
  align-items: center;
  max-width: calc(100% - 8px);

  &:hover {
    color: ${props =>
      { throw new Error("STUB"); }};
  }
`;

const DND_MODIFIERS = [restrictToParentElement];
export const ChickletTag: IStyledComponent<'web'> = styled.span`
  margin-right: 10px;
  text-overflow: ellipsis;
  width: 100%;
  overflow: hidden;

  &:hover {
    overflow: visible;
  }
`;

interface ChickletProps {
  disabled?: boolean;
  name: ReactNode;
  remove?: MouseEventHandler<SVGSVGElement>;
  inputTheme?: string;
}

const Chicklet = ({disabled, name, remove, inputTheme}: ChickletProps) => { throw new Error("STUB"); };

export type ChickletedInputContainerProps = BaseComponentProps & {
  inputTheme?: string;
  hasPlaceholder?: boolean;
  focus?: HTMLInputElement['focus'];
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
};

const ChickletedInputContainer: IStyledComponent<
  'web',
  ChickletedInputContainerProps
> = styled.div.withConfig({shouldForwardProp})<ChickletedInputContainerProps>`
  ${props =>
    { throw new Error("STUB"); }}

  color: ${props =>
    { throw new Error("STUB"); }};
  overflow: hidden;
`;

const ChickletedItem = ({
  item,
  removeItem,
  displayOption,
  CustomChickletComponent,
  inputTheme,
  disabled,
  itemId
}) => {
    throw new Error("STUB");
};

type Item = string | number | boolean | object | undefined;

export type ChickletedInputProps = ChickletedInputContainerProps & {
  selectedItems?: any[];
  placeholder?: string;
  CustomChickletComponent?: React.ComponentType<any> | null;
  reorderItems?: (newOrder: any) => void;
  displayOption?: (item: Item) => string;
  removeItem: (item: Item, e: React.MouseEvent<SVGSVGElement, MouseEvent>) => void;
};

const ChickletedInput: React.FC<ChickletedInputProps> = ({
  disabled,
  onClick,
  className,
  selectedItems = [],
  placeholder = '',
  removeItem,
  reorderItems = d => { throw new Error("STUB"); },
  displayOption = d => { throw new Error("STUB"); },
  inputTheme,
  CustomChickletComponent
}) => {
    throw new Error("STUB");
};

export default ChickletedInput;
