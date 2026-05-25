// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

/**
 * Copied from https://github.com/sarink/react-file-drop
 * For React 16.8 compatibility
 */
import React, {ReactNode, useCallback, useEffect, useState, useRef} from 'react';
import Window from 'global/window';

const isIE = () =>
  Window &&
  Window.navigator &&
  ((Window.navigator.userAgent || []).includes('MSIE') ||
    (Window.navigator.appVersion || []).includes('Trident/'));

const eventHasFiles = event => {
  // In most browsers this is an array, but in IE11 it's an Object :(

  let hasFiles = false;
  if (event.dataTransfer) {
    const types = event.dataTransfer.types;
    for (const keyOrIndex in types) {
      if (types[keyOrIndex] === 'Files') {
        hasFiles = true;
        break;
      }
    }
  }
  return hasFiles;
};

export type FileDropProps = {
  dropEffect?: 'copy' | 'move' | 'link' | 'none';
  frame?: typeof document | typeof Window | HTMLElement;
  className?: string;
  targetClassName?: string;
  draggingOverFrameClassName?: string;
  draggingOverTargetClassName?: string;
  onDragOver?: (event: any) => void;
  onDragLeave?: (event: any) => void;
  onDrop?: (fileList: FileList, event: any) => void;
  onFrameDragEnter?: (event: any) => void;
  onFrameDragLeave?: (event: any) => void;
  onFrameDrop?: (event: any) => void;
  children?: ReactNode;
};

const FileDrop = ({
  dropEffect = 'copy',
  frame = Window ? Window.document : undefined,
  className = 'file-drop',
  targetClassName = 'file-drop-target',
  draggingOverFrameClassName = 'file-drop-dragging-over-frame',
  draggingOverTargetClassName = 'file-drop-dragging-over-target',
  onDragOver,
  onDragLeave,
  onDrop,
  onFrameDragEnter,
  onFrameDragLeave,
  onFrameDrop,
  children
}: FileDropProps) => {
    throw new Error("STUB");
};

export default FileDrop;
