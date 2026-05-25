// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import document from 'global/document';
import {
  RefObject,
  TouchEvent,
  TouchEventHandler,
  MouseEventHandler as ReactMouseEventHandler,
  MouseEvent
} from 'react';
import {StyleRangeSliderType} from './slider';

function nope() {
    throw new Error("STUB");
}

type MouseEventHandlerProps = {
  vertical: boolean;
  valueListener: (distance: number) => void;
  toggleMouseOver: () => void;
  track: RefObject<StyleRangeSliderType>;
  setAnchor?: null | ((distance: number) => void);
};

export default class MouseEventHandler {
  private vertical: boolean;
  private valueListener: (distance: number) => void;
  private toggleMouseOver: () => void;
  private track: RefObject<StyleRangeSliderType>; // Set correct type
  private setAnchor: null | ((distance: number) => void); // Set correct type

  constructor({
    vertical = false,
    valueListener = nope,
    toggleMouseOver = nope,
    track,
    setAnchor = null
  }: MouseEventHandlerProps) {
    this.vertical = vertical;
    this.valueListener = valueListener;
    this.toggleMouseOver = toggleMouseOver;
    this.track = track;
    this.setAnchor = setAnchor;
  }

  handleMouseDown: ReactMouseEventHandler = (e: MouseEvent) => {
      throw new Error("STUB");
  };

  private getMousePos(e: MouseEvent) {
      throw new Error("STUB");
  }

  private getTouchPosition(e: TouchEvent) {
      throw new Error("STUB");
  }

  private mouseup = () => {
      throw new Error("STUB");
  };

  private getDistanceToTrack(pos: number) {
      throw new Error("STUB");
  }

  private mousemove = (e: MouseEvent) => {
      throw new Error("STUB");
  };

  handleTouchStart: TouchEventHandler = (e: TouchEvent) => {
      throw new Error("STUB");
  };

  private touchmove = (e: TouchEvent) => {
      throw new Error("STUB");
  };

  private touchend = () => {
      throw new Error("STUB");
  };
}
