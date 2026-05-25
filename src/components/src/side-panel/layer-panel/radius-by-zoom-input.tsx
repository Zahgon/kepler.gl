// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import classnames from 'classnames';
import React, {useCallback, useState} from 'react';
// @ts-expect-error - react-sortable-hoc libdef does not match true exports
import {sortableContainer, sortableElement, sortableHandle} from 'react-sortable-hoc';
import styled, {css} from 'styled-components';

import {ZoomStops, ZoomStopsConfig} from '@kepler.gl/types';
import {arrayMove} from '@kepler.gl/common-utils';

import {Icons, Input, PanelLabel, Button} from '../../common';

const SliderInput = styled(Input)`
  width: 48px;
  margin: 0 4px 0 8px;
  font-size: ${props => { throw new Error("STUB"); }};
`;

type StyledInputRowProps = {
  isEditing?: boolean;
};

const StyledInputRow = styled.div<StyledInputRowProps>`
  display: flex;
  align-items: center;
  width: 100%;
  justify-content: space-between;
  .layer__drag-handle {
    visibility: ${props => { throw new Error("STUB"); }};
  }
  .side-panel-panel__label {
    margin-bottom: 0;
    text-transform: none;
  }
`;

type StyledTrashProps = {
  isEditing?: boolean;
};

const StyledTrash = styled.div<StyledTrashProps>`
  color: ${props => { throw new Error("STUB"); }};
  display: flex;
  align-items: center;
  margin-left: 8px;
  visibility: ${props => { throw new Error("STUB"); }};

  &:hover {
    cursor: pointer;
    color: ${props => { throw new Error("STUB"); }};
  }
`;

const StyledDragHandle = styled.div`
  display: flex;
  align-items: center;
  opacity: 0;
`;

const dragHandleActive = css`
  .layer__drag-handle {
    color: ${props => { throw new Error("STUB"); }};
    opacity: 1;
    cursor: move;
  }
`;

const StyledSortableItem = styled.div`
  display: flex;
  align-items: center;
  padding: 4px 0;
  z-index: ${props => { throw new Error("STUB"); }};
  margin-left: -6px;

  &:not(.sorting) {
    &:hover {
      ${dragHandleActive};
    }
  }

  &.sorting-colors {
    background-color: ${props => { throw new Error("STUB"); }};
    ${dragHandleActive};
  }
`;

const SortableContainer = sortableContainer(({children}) => { throw new Error("STUB"); });
const DragHandle = sortableHandle(({className, children}) => { throw new Error("STUB"); });
const SortableItem = sortableElement(({children, isSorting}) => { throw new Error("STUB"); });

function stringToNumber(val) {
  return val === '' ? null : Number(val);
}

type InputRowProps = {
  idx: number;
  stop: number;
  value: number;
  isSorting: boolean;
  isEditing: boolean;
  onChange: (value: [number | null, number | null]) => void;
  onRemove: () => void;
};
const InputRow: React.FC<InputRowProps> = ({
  idx,
  stop,
  value,
  isSorting,
  isEditing,
  onChange,
  onRemove
}) => {
    throw new Error("STUB");
};

function insertStop(stops: ZoomStops): ZoomStops {
  let newStops: ZoomStops | null = null;
  let i = 0;
  while (!newStops && i < stops.length) {
    if (stops[i][0] + 1 < stops[i + 1][0]) {
      const st = stops[i][0] + 1;
      const value = (stops[i][1] + stops[i + 1][1]) / 2;
      newStops = [...stops.slice(0, i + 1), [st, value], ...stops.slice(i + 1)];
    } else {
      i++;
    }
  }

  if (!newStops) {
    newStops = [
      ...stops.slice(0, i),
      [stops[i][0], (stops[i][1] + stops[i + 1][1]) / 2],
      ...stops.slice(i)
    ];
  }

  return newStops;
}

type VisConfigByZoomInputContainerProps = {
  isEditing?: boolean;
};

const VisConfigByZoomInputContainer = styled.div<VisConfigByZoomInputContainerProps>`
  background-color: ${props => { throw new Error("STUB"); }};
  margin: 8px 8px 12px 8px;

  .bottom-action {
    margin-top: 8px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }

  .bottom-action.editing {
    justify-content: space-between;
  }
`;

type Props = {
  config: ZoomStopsConfig;
  property: string;
  label: string;
  unit: string;
  onChange: (update: Record<string, ZoomStopsConfig>) => void;
};

const VisConfigByZoomInput: React.FC<Props> = ({config = {}, property, onChange}) => {
    throw new Error("STUB");
};

export default VisConfigByZoomInput;
