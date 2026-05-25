// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {Component, CSSProperties, KeyboardEvent} from 'react';
import {createPortal} from 'react-dom';
import styled from 'styled-components';
import Window from 'global/window';
import classnames from 'classnames';
import get from 'lodash/get';
import {createSelector} from 'reselect';
import FeatureActionPanelFactory, {FeatureActionPanelProps} from './feature-action-panel';
import {
  EDITOR_AVAILABLE_LAYERS,
  FILTER_TYPES,
  EDITOR_MODES,
  GEOCODER_LAYER_ID,
  KeyEvent
} from '@kepler.gl/constants';
import {Layer, EditorLayerUtils} from '@kepler.gl/layers';
import {Filter, FeatureSelectionContext, Feature} from '@kepler.gl/types';
import {Feature as EditableFeature, Polygon} from '@deck.gl-community/editable-layers';
import {Datasets} from '@kepler.gl/table';

import {RootContext} from '../context';

const DECKGL_RENDER_LAYER = 'default-deckgl-overlay-wrapper';

const StyledWrapper = styled.div`
  position: relative;
`;

const editorLayerFilter = (layer: Layer) => { throw new Error("STUB"); };

EditorFactory.deps = [FeatureActionPanelFactory];

interface EditorProps {
  filters: Filter[];
  layers: Layer[];
  datasets: Datasets;
  editor: {selectedFeature: Feature; mode: string; selectionContext?: FeatureSelectionContext};
  index: number;
  className?: string;
  style: CSSProperties;
  onSelect: (f: Feature | null) => any;
  onSetEditorMode: (m: any) => void;
  onDeleteFeature: (f: Feature) => any;
  onTogglePolygonFilter: (l: Layer, f: Feature) => any;
}

export type PortalEditorProps = FeatureActionPanelProps & {
  visiblePanel: boolean;
  style?: React.CSSProperties;
};

export default function EditorFactory(
  FeatureActionPanel: React.FC<FeatureActionPanelProps>
): React.ComponentClass<EditorProps> {
    throw new Error("STUB");
}
