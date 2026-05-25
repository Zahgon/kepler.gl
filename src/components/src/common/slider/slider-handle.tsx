// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {Component, createRef, CSSProperties, RefObject} from 'react';
import classnames from 'classnames';
import styled, {IStyledComponent} from 'styled-components';
import MouseEventHandler from './mouse-event';
import {StyleRangeSliderType} from './slider';
import {BaseComponentProps} from '../../types';

export type StyledSliderHandleProps = StyledSliderTooltipProps & {
  $vertical?: boolean;
  $active?: boolean;
  ref: RefObject<Element>;
};

const StyledSliderHandle: IStyledComponent<'web', StyledSliderHandleProps> = styled.span.attrs(
  props => { throw new Error("STUB"); }
)<StyledSliderHandleProps>`
  position: absolute;
  z-index: 10;
  ${props => { throw new Error("STUB"); }}: -${props =>
    { throw new Error("STUB"); }}px;

  height: ${props =>
    { throw new Error("STUB"); }}px;
  width: ${props =>
    { throw new Error("STUB"); }}px;
  box-shadow: ${props => { throw new Error("STUB"); }};
  background-color: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};

  border-width: 1px;
  border-radius: ${props => { throw new Error("STUB"); }};
  border-style: solid;
  border-color: ${props =>
    { throw new Error("STUB"); }};

  &:hover {
    background-color: ${props => { throw new Error("STUB"); }};
    cursor: pointer;
  }

  line-height: 10px;
  font-size: 6px;
  padding: 0 3px;
  letter-spacing: 1px;
  &:after {
    content: '${props => { throw new Error("STUB"); }}';
  }
`;

export type StyledSliderTooltipProps = BaseComponentProps & {
  $sliderHandleWidth: number;
};

const StyledSliderTooltip: IStyledComponent<
  'web',
  StyledSliderTooltipProps
> = styled.div<StyledSliderTooltipProps>`
  position: absolute;
  border-radius: 3px;
  display: inline-block;
  pointer-events: none;
  transition: opacity 0.3s ease-out;
  z-index: 999;
  margin-left: ${props => { throw new Error("STUB"); }}px;
  font-size: 9.5px;
  font-weight: 500;
  padding: 7px 10px;
  background-color: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  margin-bottom: -6px;
  width: 50px;

  &:before,
  &:after {
    content: '';
    width: 0;
    height: 0;
    position: absolute;
  }

  &:before {
    border-top: 6px solid transparent;
    border-bottom: 6px solid transparent;
    left: -8px;
    top: 50%;
  }

  &:after {
    border-top: 5px solid transparent;
    border-bottom: 5px solid transparent;
    left: -6px;
    top: 50%;
    margin-top: -4px;
    border-right-color: ${props => { throw new Error("STUB"); }};
    border-right-style: solid;
    border-right-width: 6px;
  }
`;

type SliderTooltipProps = {
  value?: number | null;
  format?: (value: number | null | undefined) => number | null | undefined;
  style: CSSProperties;
  sliderHandleWidth: number;
};

const SliderTooltip = ({
  value,
  format = val => { throw new Error("STUB"); },
  style,
  sliderHandleWidth
}: SliderTooltipProps) => {
    throw new Error("STUB");
};

type SliderHandleProps = {
  sliderHandleWidth: number;
  left: string;
  display: boolean;
  valueListener: (distance: number) => void;
  vertical: boolean;
  track: RefObject<StyleRangeSliderType>;
  showTooltip: boolean;
  value?: number;
};

export default class SliderHandle extends Component {
  static defaultProps = {
    sliderHandleWidth: 12,
    left: '50%',
    display: true,
    vertical: false,
    valueListener: function valueListenerFn() {
        throw new Error("STUB");
    },
    showTooltip: false
  };

  public mouseEvent: MouseEventHandler;

  constructor(public props: SliderHandleProps) {
    super(props);

    this.mouseEvent = new MouseEventHandler({
      vertical: props.vertical,
      valueListener: props.valueListener,
      toggleMouseOver: this.toggleMouseOver,
      track: props.track
    });
  }

  state = {mouseOver: false};
  ref = createRef<HTMLSpanElement>();

  toggleMouseOver = () => {
      throw new Error("STUB");
  };

  render() {
    const style = {[this.props.vertical ? 'bottom' : 'left']: this.props.left};

    return (
      <div style={{display: this.props.display ? 'block' : 'none'}}>
        {this.props.showTooltip && this.state.mouseOver ? (
          <SliderTooltip
            style={style}
            sliderHandleWidth={this.props.sliderHandleWidth}
            value={Number.isFinite(this.props.value) ? this.props.value : null}
          />
        ) : null}
        <StyledSliderHandle
          className={classnames({
            'kg-range-slider__handle--active': this.state.mouseOver
          })}
          ref={this.ref}
          $sliderHandleWidth={this.props.sliderHandleWidth}
          $active={this.state.mouseOver}
          $vertical={this.props.vertical}
          style={style}
          onMouseDown={this.mouseEvent.handleMouseDown}
          onTouchStart={this.mouseEvent.handleTouchStart}
        />
      </div>
    );
  }
}
