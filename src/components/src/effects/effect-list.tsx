// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import styled from 'styled-components';
import classnames from 'classnames';
import {CSS} from '@dnd-kit/utilities';
import {useSortable, SortableContext, verticalListSortingStrategy} from '@dnd-kit/sortable';

import {dataTestIds} from '@kepler.gl/constants';
import {findById} from '@kepler.gl/utils';
import {Effect} from '@kepler.gl/types';
import {
  addEffect,
  updateEffect,
  removeEffect,
  reorderEffect,
  ActionHandler
} from '@kepler.gl/actions';

import {SORTABLE_EFFECT_TYPE, SORTABLE_EFFECT_PANEL_TYPE} from '../common/dnd-layer-items';
import EffectPanelFactory from './effect-panel';

export type EffectListProps = {
  effects: Effect[];
  effectOrder: string[];
  visStateActions: {
    addEffect: ActionHandler<typeof addEffect>;
    updateEffect: ActionHandler<typeof updateEffect>;
    removeEffect: ActionHandler<typeof removeEffect>;
    reorderEffect: ActionHandler<typeof reorderEffect>;
  };
  isSortable: boolean;
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
`;

type SortableStyledItemProps = {transition?: string; transform?: string};
const SortableStyledItem = styled.div<SortableStyledItemProps>`
  z-index: ${props => { throw new Error("STUB"); }};
  transition: ${props => { throw new Error("STUB"); }};
  transform: ${props => { throw new Error("STUB"); }};
  outline: none;
  &.sorting {
    opacity: 0.3;
    pointer-events: none;
  }
  &.sorting-effects .effect-panel__header {
    background-color: ${props => { throw new Error("STUB"); }};
    font-family: ${props => { throw new Error("STUB"); }};
    font-weight: ${props => { throw new Error("STUB"); }};
    font-size: ${props => { throw new Error("STUB"); }};
    line-height: ${props => { throw new Error("STUB"); }};
    *,
    *:before,
    *:after {
      box-sizing: border-box;
    }
    .effect__drag-handle {
      opacity: 1;
      color: ${props => { throw new Error("STUB"); }};
    }
  }
`;

EffectListFactory.deps = [EffectPanelFactory];

function EffectListFactory(
  EffectPanel: ReturnType<typeof EffectPanelFactory>
): React.FC<EffectListProps> {
    throw new Error("STUB");
}

export default EffectListFactory;
