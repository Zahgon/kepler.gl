// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import classnames from 'classnames';
import React, {
  ElementType,
  PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import uniq from 'lodash/uniq';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import {SortableContext, useSortable, verticalListSortingStrategy} from '@dnd-kit/sortable';
import {CSS} from '@dnd-kit/utilities';
import styled, {css} from 'styled-components';
import Portaled from '../../common/portaled';
import {Tooltip} from '../../common/styled-components';
import Typeahead from '../../common/item-selector/typeahead';
import ChickletedInput from '../../common/item-selector/chickleted-input';
import DropdownList, {ListItem} from '../../common/item-selector/dropdown-list';
import {shouldForwardProp} from '../../common/styled-components';
import {toArray} from '@kepler.gl/common-utils';
import {KeyEvent} from '@kepler.gl/constants';
import {ColorMap, ColorUI, HexColor, NestedPartial} from '@kepler.gl/types';
import {
  addCategoricalValuesToColorMap,
  addCustomPaletteColor,
  colorMapToCategoricalColorBreaks,
  colorMapToColorBreaks,
  isNumericColorBreaks,
  resetCategoricalColorMapByIndex,
  removeCategoricalValueFromColorMap,
  removeCustomPaletteColor,
  selectRestCategoricalColorMapByIndex,
  sortCustomPaletteColor,
  updateCustomPaletteColor
} from '@kepler.gl/utils';
import {ColorBreak, ColorBreakOrdinal} from '@kepler.gl/utils';
import {Add, Trash, VertDots} from '../../common/icons';
import {Button, Input} from '../../common/styled-components';
import CustomPicker from './custom-picker';

export type ActionIcons = {
  delete: ElementType;
  sort: ElementType;
  add: ElementType;
};

export type EditColorMapFunc = (v: number, i: number) => void;
export type SetColorUIFunc = (newConfig: NestedPartial<ColorUI>) => void;

/**
 * EditableColorRange
 */
export type EditableColorRangeProps = {
  item: ColorBreak;
  isLast: boolean;
  index: number;
  editColorMap?: EditColorMapFunc;
  editable: boolean;
};

export type CustomPaletteProps = {
  customPalette: ColorUI['customPalette'];
  setColorPaletteUI: SetColorUIFunc;
  showSketcher: number | boolean;
  ordinalDomain?: string[] | number[];
  actionIcons?: ActionIcons;
  onApply: (e: React.MouseEvent) => void;
  onCancel: () => void;
};

export type CustomPaletteInputProps = {
  index: number;
  isSorting: boolean;
  color: HexColor;
  colorBreaks: ColorBreakOrdinal[] | ColorBreak[] | null;
  inputColorHex: (index: number, v: HexColor) => void;
  editColorMapValue: EditColorMapFunc;
  actionIcons?: ActionIcons;
  disableAppend?: boolean;
  disableDelete?: boolean;
  onDelete: (index: number) => void;
  onAdd: (index: number) => void;
  onToggleSketcher: (index: number) => void;
};

const defaultActionIcons = {
  delete: Trash,
  sort: VertDots,
  add: Add
};

const dragHandleActive = css`
  .layer__drag-handle {
    color: ${props => { throw new Error("STUB"); }};
    opacity: 1;
    cursor: move;
  }
`;

export const ColorPaletteItem = styled.div`
  display: flex;
  align-items: center;
  padding-top: 2px;
  padding-bottom: 2px;
  z-index: ${props => { throw new Error("STUB"); }};
  justify-content: space-between;

  .custom-palette-input__left {
    display: flex;
    align-items: center;
  }

  .custom-palette-input__right {
    display: flex;
    align-items: center;
    padding-right: 6px;
  }

  &:not(.sorting):not(.disabled) {
    &:hover {
      background-color: ${props => { throw new Error("STUB"); }};
      ${dragHandleActive};
    }
  }

  &.sorting-colors {
    background-color: ${props => { throw new Error("STUB"); }};
    ${dragHandleActive};
  }
`;

const StyledDragHandle = styled.div`
  display: flex;
  align-items: center;
  opacity: 0;
`;

const StyledAction = styled.div`
  color: ${props => { throw new Error("STUB"); }};
  svg {
    &:hover {
      color: ${props => { throw new Error("STUB"); }};
    }
  }

  margin-left: 4px;
  &:hover {
    cursor: pointer;
  }
`;

export const DividerLine = styled.div`
  height: 1px;
  background-color: ${props => { throw new Error("STUB"); }};
  margin-top: 8px;
`;

export const ColorSwatch = styled.div.attrs({
  className: 'custom-palette__swatch'
})`
  background-color: ${props => { throw new Error("STUB"); }};
  width: 32px;
  height: 18px;
  display: inline-block;
  &:hover {
    box-shadow: ${props => { throw new Error("STUB"); }};
    cursor: pointer;
  }
`;

const StyledButtonContainer = styled.div`
  margin-top: 11px;
  display: flex;
  direction: rtl;
  padding: 0 12px;
`;

const StyledAddStepContainer = styled.div`
  margin-top: 11px;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding: 0 12px;
  color: ${props => { throw new Error("STUB"); }};
  .addcolor {
    margin-top: 4px;
  }
`;

const StyledInput = styled(Input).withConfig({shouldForwardProp})<{
  width: string;
  textAlign: string;
}>`
  width: ${props => { throw new Error("STUB"); }};
  text-align: ${props => { throw new Error("STUB"); }};
  pointer-events: ${props => { throw new Error("STUB"); }};
  font-size: 10px;
  padding-left: 4px;
  padding-right: 4px;
`;

const InputText = styled.div.withConfig({shouldForwardProp})<{width: string; textAlign: string}>`
  ${props => { throw new Error("STUB"); }};
  background-color: transparent;
  border-color: transparent;
  width: ${props => { throw new Error("STUB"); }};
  text-align: ${props => { throw new Error("STUB"); }};
  font-size: 10px;
  padding-left: 4px;
  padding-right: 4px;

  &:hover {
    cursor: auto;
    background-color: transparent;
    border-color: transparent;
  }
`;

type SortableItemProps = {
  id: string;
  children: (listeners: any) => React.ReactNode;
  className?: string;
  isSorting: boolean;
};

const SortableItem = ({id, children, isSorting}: SortableItemProps) => {
    throw new Error("STUB");
};

type WrappedSortableContainerProps = {
  children?: React.ReactNode;
  className?: string;
  onSortEnd: (event: DragEndEvent) => void;
  onSortStart: () => void;
};

const WrappedSortableContainer = ({
  children,
  className,
  onSortEnd,
  onSortStart
}: WrappedSortableContainerProps) => {
    throw new Error("STUB");
};

type DragHandleProps = PropsWithChildren<{className?: string}>;
const DragHandle = ({className, children, ...listeners}: DragHandleProps) => { throw new Error("STUB"); };

export type ColorPaletteInputProps = {
  value: string | number;
  onChange: (val: unknown) => void;
  id: string;
  width: string;
  textAlign: string;
  editable: boolean;
};

export const ColorPaletteInput = ({
  value,
  onChange,
  id,
  width,
  textAlign,
  editable
}: ColorPaletteInputProps) => {
    throw new Error("STUB");
};

const Dash = styled.div`
  width: 6px;
  border-top: 1px solid ${props => { throw new Error("STUB"); }};
  margin-left: 4px;
  margin-right: 4px;
`;

const StyledRangeInput = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-left: 12px;
`;

const StyledColorHexInput = styled.div`
  margin-left: 12px;
`;

export const EditableColorRange: React.FC<EditableColorRangeProps> = ({
  item,
  isLast,
  index,
  editColorMap,
  editable
}) => {
    throw new Error("STUB");
};

export const AddColorStop = ({onColorAdd, IconComponent}) => { throw new Error("STUB"); };

export const DeleteColorStop = ({onColorDelete, IconComponent}) => { throw new Error("STUB"); };

export const CustomPaletteInput: React.FC<CustomPaletteInputProps> = ({
  index,
  isSorting,
  color,
  colorBreaks,
  inputColorHex,
  editColorMapValue,
  actionIcons = defaultActionIcons,
  disableAppend,
  disableDelete,
  onDelete,
  onAdd,
  onToggleSketcher
}) => {
    throw new Error("STUB");
};

const StyledCategoricalValuePickerWrapper = styled.div.attrs({
  className: 'categorical-value-picker'
})`
  width: 150px;
  color: ${props => { throw new Error("STUB"); }};
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  column-gap: 8px;
  align-items: center;
  cursor: pointer;
`;

type StyledCategoricalValuePickerProps = {noBorder: boolean};
const StyledCategoricalValuePicker = styled.div<StyledCategoricalValuePickerProps>`
  width: fit-content;
  font-size: 11px;
  border-bottom: ${props => { throw new Error("STUB"); }};
  cursor: pointer;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  max-width: 100px;
`;

type DropdownValuesWrapperProps = {width: number};
const DropdownValuesWrapper = styled.div<DropdownValuesWrapperProps>`
  border: 0;
  width: 100%;
  left: 0;
  z-index: ${props => { throw new Error("STUB"); }};
  width: ${props => { throw new Error("STUB"); }}px;
`;

type SelectedValuesWrapperProps = {width: number; height: number};
const SelectedValuesWrapper = styled(DropdownValuesWrapper)<SelectedValuesWrapperProps>`
  width: ${props => { throw new Error("STUB"); }}px;
  max-height: ${props => { throw new Error("STUB"); }}px;
  overflow: auto;

  .custom-palette-chickleted-input {
    padding: 8px;
    background-color: ${props => { throw new Error("STUB"); }};
  }
`;

const StyledDropdownHeader = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  color: ${props => { throw new Error("STUB"); }};
  padding: 0 8px;
  font-size: 10px;

  .button {
    margin: 0;
    padding: 0;
    width: fit-content;
  }
`;

const StyledTooltipContent = styled.div`
  padding: 8px;
  width: 150px;
  box-sizing: border-box;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

  div {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
`;

const NUMBER_VALUES_IN_TOOLTIP = 10;

const CategoricalSelectorContext = React.createContext({
  onSelectRest: () => { throw new Error("STUB"); },
  onReset: () => { throw new Error("STUB"); }
});

// Categorical values dropdownlist:
// extending DropdownList and adding 'Select the Rest' and 'Reset' buttons
class ModifiedDropdownList extends DropdownList {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <>
        <CategoricalSelectorContext.Consumer>
          {context => { throw new Error("STUB"); }}
        </CategoricalSelectorContext.Consumer>
      </>
    );
  }
}

export type CategoricalSelectorProps = {
  index: number;
  selectedValues: (string | number | null)[];
  allValues: string[] | number[];
  addColorMapValue?: (v: (number | string | null)[], i: number) => void;
  removeColorMapValue?: (v: number | string, i: number) => void;
  resetColorMapValue?: (i: number) => void;
  selectRestColorMapValue?: (i: number) => void;
  editable?: boolean;
};

// Categorical values selector for editing categorical values
export const CategoricalSelector: React.FC<CategoricalSelectorProps> = ({
  index,
  selectedValues,
  allValues,
  addColorMapValue,
  removeColorMapValue,
  resetColorMapValue,
  selectRestColorMapValue,
  editable = true
}: CategoricalSelectorProps) => {
    throw new Error("STUB");
};

export type CategoricalCustomPaletteInputProps = {
  index: number;
  isSorting: boolean;
  color: HexColor;
  colorMap?: ColorMap | null;
  addColorMapValue: (v: (number | string | null)[], i: number) => void;
  removeColorMapValue: (v: number | string, i: number) => void;
  resetColorMapValue: (i: number) => void;
  selectRestColorMapValue: (i: number) => void;
  actionIcons?: ActionIcons;
  onDelete: (index: number) => void;
  onAdd: (index: number) => void;
  onToggleSketcher: (index: number) => void;
  allValues: string[] | number[];
  disableDelete?: boolean;
};

export const CategoricalCustomPaletteInput: React.FC<CategoricalCustomPaletteInputProps> = ({
  index,
  isSorting,
  color,
  colorMap,
  actionIcons = defaultActionIcons,
  onDelete,
  disableDelete,
  onToggleSketcher,
  addColorMapValue,
  removeColorMapValue,
  resetColorMapValue,
  selectRestColorMapValue,
  allValues
}: CategoricalCustomPaletteInputProps) => {
    throw new Error("STUB");
};

export const BottomAction = ({onCancel, onConfirm}) => { throw new Error("STUB"); };

const StyledCustomPalette = styled.div.attrs({
  className: 'custom-palette'
})`
  margin-top: 8px;
`;

function CustomPaletteFactory(): React.FC<CustomPaletteProps> {
    throw new Error("STUB");
}

export default CustomPaletteFactory;
