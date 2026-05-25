// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import styled from 'styled-components';
import classnames from 'classnames';

import {Layer, LayerClassesType} from '@kepler.gl/layers';
import {Datasets} from '@kepler.gl/table';
import {UIStateActions, VisStateActions, MapStateActions} from '@kepler.gl/actions';

import {useSortable, SortableContext, verticalListSortingStrategy} from '@dnd-kit/sortable';
import {CSS} from '@dnd-kit/utilities';
import LayerPanelFactory from './layer-panel';
import {findById} from '@kepler.gl/utils';
import {dataTestIds} from '@kepler.gl/constants';
import {SplitMap} from '@kepler.gl/types';
import {SORTABLE_LAYER_TYPE, SORTABLE_SIDE_PANEL_TYPE} from '../../common/dnd-layer-items';

export type LayerListProps = {
  datasets: Datasets;
  layers: Layer[];
  layerOrder: string[];
  layerClasses: LayerClassesType;
  isSortable?: boolean;
  splitMap?: SplitMap;
  uiStateActions: typeof UIStateActions;
  visStateActions: typeof VisStateActions;
  mapStateActions: typeof MapStateActions;
};

export type LayerListFactoryDeps = [typeof LayerPanelFactory];

// make sure the element is always visible while is being dragged
// item being dragged is appended in body, here to reset its global style

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

interface SortableStyledItemProps {
  $transition?: string;
  $transform?: string;
}

const SortableStyledItem = styled.div<SortableStyledItemProps>`
  transition: ${props => { throw new Error("STUB"); }};
  transform: ${props => { throw new Error("STUB"); }};
  &.sorting {
    opacity: 0.3;
    pointer-events: none;
  }
  &.sorting-layers .layer-panel__header {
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
    .layer__drag-handle {
      opacity: 1;
      color: ${props => { throw new Error("STUB"); }};
    }
  }
`;

const INITIAL_LAYERS_TO_SHOW: Layer[] = [];

LayerListFactory.deps = [LayerPanelFactory];

function LayerListFactory(LayerPanel: ReturnType<typeof LayerPanelFactory>) {
    throw new Error("STUB");
}
export default LayerListFactory;
