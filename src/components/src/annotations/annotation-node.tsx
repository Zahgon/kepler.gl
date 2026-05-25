// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {FC} from 'react';
import {useDraggable} from '@dnd-kit/core';
import {Annotation, AnnotationWithArm} from '@kepler.gl/types';
import {AnnotationKind} from '@kepler.gl/constants';
import {makeMarker, MapViewport, CircleAnnotationMarker} from './annotation-utils';

const HANDLE_RADIUS = 6;

const MoveHandle: FC<{id: string; x: number; y: number}> = ({id, x, y}) => {
    throw new Error("STUB");
};

const ResizeHandle: FC<{id: string; x: number; y: number}> = ({id, x, y}) => {
    throw new Error("STUB");
};

export type AnnotationNodeProps = {
  annotation: Annotation;
  viewport: MapViewport;
  isEditing: boolean;
  isSelected: boolean;
};

const AnnotationNode: FC<AnnotationNodeProps> = ({annotation, viewport, isEditing, isSelected}) => {
    throw new Error("STUB");
};

export default AnnotationNode;
