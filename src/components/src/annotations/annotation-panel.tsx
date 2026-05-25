// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback} from 'react';
import classnames from 'classnames';
import styled from 'styled-components';
import {injectIntl, IntlShape} from 'react-intl';
import {
  addAnnotation,
  removeAnnotation,
  updateAnnotation,
  duplicateAnnotation,
  setSelectedAnnotation,
  ActionHandler
} from '@kepler.gl/actions';
import {visStateLens, mapStateLens} from '@kepler.gl/reducers';
import {Annotation} from '@kepler.gl/types';
import {
  AnnotationKind,
  ANNOTATION_KINDS,
  ANNOTATION_LINE_WIDTH_OPTIONS
} from '@kepler.gl/constants';
import {VisState} from '@kepler.gl/schemas';
import {MapState} from '@kepler.gl/types';

import {withState} from '../injector';
import {Add, ArrowDown, ArrowDownSmall, Copy, EyeSeen, EyeUnseen, Trash} from '../common/icons';
import {StyledPanelHeader, Tooltip, Button} from '../common/styled-components';
import Portaled from '../common/portaled';
import SingleColorPalette from '../side-panel/layer-panel/single-color-palette';
import {hexToRgb, rgbToHex} from '@kepler.gl/utils';
import {FormattedMessage} from '@kepler.gl/localization';

// Styled components

const StyledAnnotationPanelContainer = styled.div`
  display: flex;
  flex-direction: column;
  pointer-events: none !important;
  flex-grow: 1;
  justify-content: space-between;
  overflow: hidden;

  & > * {
    pointer-events: all;
  }
`;

const StyledAnnotationPanel = styled.div`
  top: 0;
  background-color: ${props => { throw new Error("STUB"); }};
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  overflow: hidden;
`;

const StyledAnnotationPanelHeader = styled.div`
  padding: ${({theme}) =>
    { throw new Error("STUB"); }};
  border-bottom: 1px solid ${props => { throw new Error("STUB"); }};
  min-width: ${({theme}) => { throw new Error("STUB"); }}px;
`;

const StyledPanelHeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const StyledPanelTitle = styled.div`
  color: ${props => { throw new Error("STUB"); }};
  font-size: ${props => { throw new Error("STUB"); }};
  line-height: ${props => { throw new Error("STUB"); }};
  font-weight: 400;
  letter-spacing: 1.25px;
`;

const StyledAddButton = styled.div`
  display: flex;
  align-items: center;
  height: ${props => { throw new Error("STUB"); }};
  width: fit-content;
  padding: 4px 10px;
  background-color: ${props => { throw new Error("STUB"); }};
  border-radius: ${props => { throw new Error("STUB"); }};
  font-size: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  cursor: pointer;
  font-weight: 500;
  letter-spacing: 0.3px;
  border: none;
  &:hover {
    background-color: ${props => { throw new Error("STUB"); }};
  }
`;

const StyledAddIcon = styled(Add)`
  margin-right: 8px;
  height: 16px;
`;

const StyledAnnotationPanelContent = styled.div`
  ${props => { throw new Error("STUB"); }};
  padding: 10px 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`;

const StyledAnnotationItemWrapper = styled.div`
  font-size: 12px;
  border-radius: 1px;
  margin: 3px 16px;
`;

const StyledAnnotationItemHeader = styled(StyledPanelHeader)`
  height: ${props => { throw new Error("STUB"); }}px;
  position: relative;
  align-items: stretch;

  &:hover {
    cursor: pointer;
    background-color: ${props => { throw new Error("STUB"); }};
  }

  border-left: 3px solid ${props => { throw new Error("STUB"); }};
`;

const HeaderLabelSection = styled.div`
  margin-left: 10px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
`;

const StyledAnnotationLabel = styled.div`
  font-size: 12px;
  color: ${props => { throw new Error("STUB"); }};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const StyledAnnotationKind = styled.div`
  font-size: 10px;
  color: ${props => { throw new Error("STUB"); }};
  margin-top: 2px;
`;

const HeaderActionSection = styled.div`
  display: flex;
  position: absolute;
  height: 100%;
  align-items: stretch;
  right: 10px;
  &:hover {
    .annotation-panel__header__actions__hidden {
      opacity: 1;
      background-color: ${props => { throw new Error("STUB"); }};
    }
  }
`;

type StyledHiddenActionsProps = {$isConfigActive: boolean};
const StyledPanelHeaderHiddenActions = styled.div.attrs({
  className: 'annotation-panel__header__actions__hidden'
})<StyledHiddenActionsProps>`
  opacity: 0;
  display: flex;
  align-items: center;
  transition: opacity 0.4s ease, background-color 0.4s ease;
  background-color: ${props =>
    { throw new Error("STUB"); }};

  &:hover {
    opacity: 1;
  }
`;

const HeaderActionWrapper = styled.div<{$active?: boolean; $hoverColor?: string}>`
  margin-left: 8px;
  display: flex;
  align-items: center;
  color: ${props =>
    { throw new Error("STUB"); }};
  cursor: pointer;

  &:hover {
    color: ${props =>
      { throw new Error("STUB"); }};
  }
`;

const StyledConfigSection = styled.div`
  position: relative;
  margin: ${props => { throw new Error("STUB"); }};
  padding: ${props => { throw new Error("STUB"); }};
`;

const StyledConfigRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 9px;
`;

const StyledConfigLabel = styled.div`
  font-size: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  text-transform: capitalize;
`;

const StyledSelect = styled.select`
  background: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  border: 1px solid ${props => { throw new Error("STUB"); }};
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 12px;
  cursor: pointer;
  width: 100px;
`;

const StyledColorButtonWrapper = styled.div`
  width: 100px;
  .button {
    color: ${props => { throw new Error("STUB"); }};
    display: flex;
    gap: 5px;
    border: none;
    transition: background 0.2s;
    background-color: ${props => { throw new Error("STUB"); }};
    padding: 8px 5px 8px 10px;
    &:active {
      color: ${props => { throw new Error("STUB"); }};
      background-color: ${props => { throw new Error("STUB"); }};
    }
    &:hover {
      color: ${props => { throw new Error("STUB"); }};
      background-color: ${props => { throw new Error("STUB"); }};
    }
    & > svg {
      margin-right: 0;
    }
  }
`;

const StyledColorDropdown = styled.div`
  ${props => { throw new Error("STUB"); }}
  background-color: ${props => { throw new Error("STUB"); }};
  box-shadow: ${props => { throw new Error("STUB"); }};
  border-radius: ${props => { throw new Error("STUB"); }};
  overflow-y: auto;
  max-height: 500px;
  position: relative;
  z-index: 999;
  width: 220px;
`;

const InlineColorPicker: React.FC<{
  color: [number, number, number];
  onSetColor: (value: [number, number, number]) => void;
}> = ({color, onSetColor}) => {
    throw new Error("STUB");
};

// Types
export type AnnotationManagerState = {
  visState: VisState;
  mapState: MapState;
  visStateActions: {
    addAnnotation: ActionHandler<typeof addAnnotation>;
    removeAnnotation: ActionHandler<typeof removeAnnotation>;
    updateAnnotation: ActionHandler<typeof updateAnnotation>;
    duplicateAnnotation: ActionHandler<typeof duplicateAnnotation>;
    setSelectedAnnotation: ActionHandler<typeof setSelectedAnnotation>;
  };
};

export type AnnotationManagerProps = {
  intl: IntlShape;
} & AnnotationManagerState;

AnnotationManagerFactory.deps = [];

export default function AnnotationManagerFactory(): React.FC<any> {
    throw new Error("STUB");
}
