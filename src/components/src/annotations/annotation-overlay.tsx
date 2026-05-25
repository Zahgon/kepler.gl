// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {FC, useCallback, useMemo} from 'react';
import styled from 'styled-components';
import {
  DndContext,
  DragMoveEvent,
  DragStartEvent,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import {Annotation} from '@kepler.gl/types';
import {ActionHandler, updateAnnotation, setSelectedAnnotation} from '@kepler.gl/actions';
import AnnotationNode from './annotation-node';
import AnnotationText from './annotation-text';
import {MapViewport, movePoint, moveText, resizeCircle} from './annotation-utils';

const AnnotationOverlayContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
`;

const AnnotationSvgContainer = styled.svg`
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
`;

const AnnotationTextContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
`;

export type AnnotationOverlayProps = {
  annotations: Annotation[];
  selectedAnnotationId: string | null;
  isEditingAnnotationText: boolean;
  isAnnotationMode: boolean;
  mapIndex: number;
  viewport: MapViewport;
  updateAnnotation: ActionHandler<typeof updateAnnotation>;
  setSelectedAnnotation: ActionHandler<typeof setSelectedAnnotation>;
};

const AnnotationOverlay: FC<AnnotationOverlayProps> = ({
  annotations,
  selectedAnnotationId,
  isEditingAnnotationText,
  isAnnotationMode,
  mapIndex,
  viewport,
  updateAnnotation: onUpdateAnnotation,
  setSelectedAnnotation: onSetSelectedAnnotation
}) => {
    throw new Error("STUB");
};

export default AnnotationOverlay;
