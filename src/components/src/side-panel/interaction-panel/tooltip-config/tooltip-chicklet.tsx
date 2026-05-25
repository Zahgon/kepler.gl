// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useState, CSSProperties} from 'react';
import styled, {IStyledComponent} from 'styled-components';
import classnames from 'classnames';
import {DraggableAttributes} from '@dnd-kit/core';
import {CSS, Transform} from '@dnd-kit/utilities';
import {ChickletButton} from '../../../common/item-selector/chickleted-input';
import {Hash, Delete, VertDots} from '../../../common/icons';
import DropdownList from '../../../common/item-selector/dropdown-list';
import {FormattedMessage} from '@kepler.gl/localization';
import {TimeLabelFormat, TooltipFields} from '@kepler.gl/types';
import {getFormatValue, getFormatLabels} from '@kepler.gl/utils';
import TippyTooltip from '../../../common/tippy-tooltip';
import {TooltipFormat} from '@kepler.gl/constants';
import useOnClickOutside from '../../../hooks/use-on-click-outside';
import {BaseComponentProps} from '../../../types';

interface TooltipChickletProps {
  disabled: boolean;
  item: {name: string};
  displayOption: (item: any) => string;
  remove: any;

  attributes: DraggableAttributes;
  listeners: any;
  setNodeRef: (node: HTMLElement | null) => void;
  transform: Transform | null;
  transition?: string;
  isDragging: boolean;
}

type TooltipConfig = {
  fieldsToShow: {
    [key: string]: {name: string; format: string | null}[];
  };
  compareMode: boolean;
  compareType: string | null;
};

const ChickletAddonWrapper = styled.div`
  position: relative;
`;

const ChickletAddon = styled.div`
  margin-right: 4px;
`;

const StyledPopover = styled.div`
  margin-left: -64px;
  position: absolute;
  top: 20px;
  width: 140px;
  z-index: 101;
`;

const hashStyles = {
  SHOW: 'SHOW' as const,
  ACTIVE: 'ACTIVE' as const
};

export type IconDivProps = BaseComponentProps & {
  $status?: 'SHOW' | 'ACTIVE' | null;
};

const IconDiv: IStyledComponent<'web', IconDivProps> = styled.div.attrs({
  className: 'tooltip-chicklet__icon'
})<IconDivProps>`
  color: ${props =>
    { throw new Error("STUB"); }};
`;

export type SortableStyledItemProps = BaseComponentProps & {
  $transition?: CSSProperties['transition'];
  $transform?: CSSProperties['transform'];
  ref: (node: HTMLElement | null) => void;
};
const SortableStyledItem: IStyledComponent<
  'web',
  SortableStyledItemProps
> = styled.div<SortableStyledItemProps>`
  transition: ${props => { throw new Error("STUB"); }};
  transform: ${props => { throw new Error("STUB"); }};
  &.sorting {
    opacity: 0.3;
    pointer-events: none;
  }
  &:hover {
    .tooltip-chicklet__drag-handler {
      opacity: 1;
    }
  }
`;

const StyledDragHandle = styled.div.attrs({
  className: 'tooltip-chicklet__drag-handler'
})`
  display: flex;
  align-items: center;
  z-index: 1000;
  opacity: 0;
  margin-left: -5px;
  &:hover {
    cursor: move;
    color: ${props => { throw new Error("STUB"); }};
  }
`;

const StyledTag = styled.span`
  margin-right: 5px;
  text-overflow: ellipsis;
  width: 100%;
  overflow: hidden;
  max-width: 160px;
`;

function getFormatTooltip(formatLabels: TimeLabelFormat[], format: string | null) {
    throw new Error("STUB");
}

// TODO: a factory should take other factories as input
function TooltipChickletFactory(
  dataId: string,
  config: TooltipConfig,
  onChange: (cfg: TooltipConfig) => void,
  fields: TooltipFields[],
  onDisplayFormatChange
): React.FC<TooltipChickletProps> {
    throw new Error("STUB");
}

export default TooltipChickletFactory;
