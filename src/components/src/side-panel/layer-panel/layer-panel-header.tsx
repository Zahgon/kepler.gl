// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {
  useState,
  ComponentType,
  MouseEventHandler,
  MouseEvent,
  ChangeEventHandler
} from 'react';
import classnames from 'classnames';
import styled, {css} from 'styled-components';
import PanelHeaderActionFactory from '../panel-header-action';
import {Tooltip, shouldForwardProp} from '../../common/styled-components';
import {
  Copy,
  ArrowDown,
  EyeSeen,
  EyeUnseen,
  Trash,
  VertDots,
  WarningSign,
  Reset,
  ZoomIn
} from '../../common/icons';

import {InlineInput, StyledPanelHeader} from '../../common/styled-components';
import {FormattedMessage} from '@kepler.gl/localization';
import {dataTestIds} from '@kepler.gl/constants';
import {RGBColor} from '@kepler.gl/types';
import {BaseProps} from '../../common/icons';

export type LayerLabelEditorProps = {
  layerId: string;
  label?: string;
  onEdit: ChangeEventHandler;
  onFocus: ChangeEventHandler;
  onBlur: ChangeEventHandler;
};

export type LayerTitleSectionProps = {
  layerType?: string | null;
  layerId: string;
  label?: string;
  onUpdateLayerLabel: ChangeEventHandler;
  onFocus: ChangeEventHandler;
  onBlur: ChangeEventHandler;
};

export type LayerPanelHeaderProps = {
  layerId: string;
  isVisible: boolean;
  isValid: boolean;
  onToggleVisibility: MouseEventHandler;
  onUpdateLayerLabel: ChangeEventHandler;
  onToggleEnableConfig: MouseEventHandler;
  onRemoveLayer: MouseEventHandler;
  onZoomToLayer: MouseEventHandler;
  onDuplicateLayer: MouseEventHandler;
  onResetIsValid: MouseEventHandler;
  isConfigActive: boolean;
  showRemoveLayer?: boolean;
  label?: string;
  layerType?: string | null;
  allowDuplicate?: boolean;
  isDragNDropEnabled?: boolean;
  warning?: boolean;
  labelRCGColorValues?: RGBColor | null;
  actionIcons?: {
    remove: ComponentType<Partial<BaseProps>>;
    visible: ComponentType<Partial<BaseProps>>;
    hidden: ComponentType<Partial<BaseProps>>;
    enableConfig: ComponentType<Partial<BaseProps>>;
    disableConfig?: ComponentType<Partial<BaseProps>>;
    resetIsValid: ComponentType<Partial<BaseProps>>;
    duplicate: ComponentType<Partial<BaseProps>>;
    crosshairs: ComponentType<Partial<BaseProps>>;
  };
  listeners?: React.ElementType;
};

type HeaderActionSectionProps = {
  isEditingLabel: boolean;
};

export type LayerPanelHeaderActionSectionProps = LayerPanelHeaderProps & HeaderActionSectionProps;

const getBorderCss = status => css`
  border-top: 2px solid ${({theme}) => { throw new Error("STUB"); }};
  border-bottom: 2px solid ${({theme}) => { throw new Error("STUB"); }};
  border-right: 2px solid ${({theme}) => { throw new Error("STUB"); }};
`;

const StyledLayerPanelHeader = styled(StyledPanelHeader)`
  height: ${props => { throw new Error("STUB"); }}px;
  position: relative;
  align-items: stretch;

  .layer__remove-layer {
    opacity: 0;
  }

  .layer__drag-handle__placeholder {
    height: 20px;
    padding: 10px;
  }

  ${props => { throw new Error("STUB"); }}

  &:hover {
    cursor: pointer;
    background-color: ${props => { throw new Error("STUB"); }};

    .layer__drag-handle {
      opacity: 1;
    }

    .layer__remove-layer {
      opacity: 1;
    }
  }
`;

const HeaderLabelSection = styled.div`
  display: flex;
  color: ${props => { throw new Error("STUB"); }};
  flex-grow: 1;
  align-items: stretch;
  // leave space for eye and collapse icon
  padding-right: 50px;
`;

const HeaderActionSection = styled.div.withConfig({shouldForwardProp})<HeaderActionSectionProps>`
  display: flex;
  position: absolute;
  height: 100%;
  align-items: stretch;
  right: 10px;
  pointer-events: ${props => { throw new Error("STUB"); }};
  &:hover {
    .layer-panel__header__actions__hidden {
      opacity: 1;
      background-color: ${props => { throw new Error("STUB"); }};
    }
  }
`;

type StyledPanelHeaderHiddenActionsProps = {
  isConfigActive: LayerPanelHeaderProps['isConfigActive'];
};

// Hiden actions only show up on hover
const StyledPanelHeaderHiddenActions = styled.div.withConfig({shouldForwardProp}).attrs({
  className: 'layer-panel__header__actions__hidden'
})<StyledPanelHeaderHiddenActionsProps>`
  opacity: 0;
  display: flex;
  align-items: center;
  background-color: ${props =>
    { throw new Error("STUB"); }};
  transition:
    opacity 0.4s ease,
    background-color 0.4s ease;

  &:hover {
    opacity: 1;
  }
`;

const StyledDragHandle = styled.div`
  display: flex;
  align-items: center;
  opacity: 0;
  z-index: 1000;

  &:hover {
    cursor: move;
    opacity: 1;
    color: ${props => { throw new Error("STUB"); }};
  }
`;

export const DragHandle: React.FC<{
  className?: string;
  listeners?: any;
  children?: React.ReactNode;
}> = ({className, listeners, children}) => { throw new Error("STUB"); };

const noOp = (event: MouseEvent) => {
    throw new Error("STUB");
};

export const LayerLabelEditor: React.FC<LayerLabelEditorProps> = ({
  layerId,
  label,
  onEdit,
  onFocus,
  onBlur
}) => { throw new Error("STUB"); };

export function LayerTitleSectionFactory() {
    throw new Error("STUB");
}

LayerPanelHeaderActionSectionFactory.deps = [PanelHeaderActionFactory];

export function LayerPanelHeaderActionSectionFactory(
  PanelHeaderAction: ReturnType<typeof PanelHeaderActionFactory>
) {
    throw new Error("STUB");
}

const StyledHeaderWaring = styled.div`
  position: absolute;
  right: -9px;
  top: calc(50% - 9px);
  color: ${({theme}) => { throw new Error("STUB"); }};
`;

export const HeaderWarning = ({warning, id}) => { throw new Error("STUB"); };

const RotatedIcon = styled.div`
  display: inline-flex;
  transform: rotate(180deg);
`;

const defaultActionIcons = {
  remove: props => { throw new Error("STUB"); },
  visible: props => { throw new Error("STUB"); },
  hidden: props => { throw new Error("STUB"); },
  enableConfig: props => { throw new Error("STUB"); },
  disableConfig: props => { throw new Error("STUB"); },
  duplicate: props => { throw new Error("STUB"); },
  resetIsValid: Reset,
  crosshairs: props => { throw new Error("STUB"); }
};

LayerPanelHeaderFactory.deps = [LayerTitleSectionFactory, LayerPanelHeaderActionSectionFactory];

function LayerPanelHeaderFactory(
  LayerTitleSection: ReturnType<typeof LayerTitleSectionFactory>,
  LayerPanelHeaderActionSection: ReturnType<typeof LayerPanelHeaderActionSectionFactory>
) {
    throw new Error("STUB");
}

export default LayerPanelHeaderFactory;
