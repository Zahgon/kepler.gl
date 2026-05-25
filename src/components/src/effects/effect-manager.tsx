// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo, useState, useCallback} from 'react';
import styled from 'styled-components';
import {injectIntl, IntlShape} from 'react-intl';

import {
  addEffect,
  updateEffect,
  removeEffect,
  reorderEffect,
  ActionHandler
} from '@kepler.gl/actions';
import {
  LIGHT_AND_SHADOW_EFFECT,
  EFFECT_DESCRIPTIONS,
  DISTANCE_FOG_TYPE,
  SURFACE_FOG_TYPE
} from '@kepler.gl/constants';
import {visStateLens} from '@kepler.gl/reducers';
import {Effect} from '@kepler.gl/types';
import {VisState} from '@kepler.gl/schemas';

import {withState} from '../injector';
import SidePanelTitleFactory from './side-panel-title';
import EffectListFactory from './effect-list';
import EffectTypeSelectorFactory, {EffectTypeSelectorProps} from './effect-type-selector';

export type EffectManagerState = {
  visState: VisState;
  visStateActions: {
    addEffect: ActionHandler<typeof addEffect>;
    updateEffect: ActionHandler<typeof updateEffect>;
    removeEffect: ActionHandler<typeof removeEffect>;
    reorderEffect: ActionHandler<typeof reorderEffect>;
  };
  effects: Effect[];
  effectOrder: string[];
  children: React.ReactNode;
};
export type EffectManagerProps = EffectManagerWithIntlProp & EffectManagerState;

export type EffectManagerWithIntlProp = {intl: IntlShape};

const StyledEffectPanelContainer = styled.div`
  display: flex;
  flex-direction: column;
  pointer-events: none !important; /* prevent padding from blocking input */
  flex-grow: 1;
  justify-content: space-between;
  overflow: hidden;

  & > * {
    /* all children should allow input */
    pointer-events: all;
  }
`;

// top right position absolute
const StyledEffectPanel = styled.div`
  top: 0;
  background-color: ${props => { throw new Error("STUB"); }};
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  overflow: hidden;
`;

const StyledEffectPanelHeader = styled.div`
  padding: ${({theme}) =>
    { throw new Error("STUB"); }};
  border-bottom: 1px solid ${props => { throw new Error("STUB"); }};
  min-width: ${({theme}) => { throw new Error("STUB"); }}px;
`;

type StyledEffectPanelContentProps = {
  $extended?: boolean;
};
const StyledEffectPanelContent = styled.div<StyledEffectPanelContentProps>`
  ${props => { throw new Error("STUB"); }};
  padding: ${props => { throw new Error("STUB"); }};
  overflow: overlay;
  display: flex;
  flex-direction: column;
`;

EffectManagerFactory.deps = [EffectListFactory, SidePanelTitleFactory, EffectTypeSelectorFactory];

function EffectManagerFactory(
  EffectList: ReturnType<typeof EffectListFactory>,
  SidePanelTitle: ReturnType<typeof SidePanelTitleFactory>,
  EffectTypeSelector: ReturnType<typeof EffectTypeSelectorFactory>
): React.FC<EffectManagerProps> {
    throw new Error("STUB");
}

export default EffectManagerFactory;
