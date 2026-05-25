// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useMemo, PropsWithChildren} from 'react';
import styled from 'styled-components';
import {DndContext as DndKitContext, DragOverlay} from '@dnd-kit/core';

import Console from 'global/console';
import {VisState} from '@kepler.gl/schemas';

import LayerPanelHeaderFactory from './side-panel/layer-panel/layer-panel-header';
import useDndLayers from './hooks/use-dnd-layers';
import useDndEffects from './hooks/use-dnd-effects';

import {
  DND_MODIFIERS,
  DND_EMPTY_MODIFIERS,
  SORTABLE_LAYER_TYPE,
  SORTABLE_EFFECT_TYPE
} from './common/dnd-layer-items';

export type DndContextProps = PropsWithChildren<{
  visState: VisState;
}>;

export type DndContextComponent = React.FC<DndContextProps>;

export const DragItem = styled.div`
  color: ${props => { throw new Error("STUB"); }};
  border-radius: ${props => { throw new Error("STUB"); }}px;
  padding: 5px 10px;
  display: inline;
`;

const nop = () => { throw new Error("STUB"); };

DndContextFactory.deps = [LayerPanelHeaderFactory];

function DndContextFactory(
  LayerPanelHeader: ReturnType<typeof LayerPanelHeaderFactory>
): React.FC<DndContextProps> {
    throw new Error("STUB");
}

export default DndContextFactory;
