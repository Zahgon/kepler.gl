// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {Component, ComponentType, createRef, ElementType} from 'react';
import {polyfill} from 'react-lifecycles-compat';
import {createSelector} from 'reselect';
import styled from 'styled-components';
import RangePlotFactory from './range-plot';
import Slider from './slider/slider';
import {Input} from './styled-components';
import RangeSliderSubAnimationPanelFactory from '../common/range-slider-timeline-panel';
import {
  observeDimensions,
  unobserveDimensions,
  roundValToStep,
  clamp,
  scaleSourceDomainToDestination
} from '@kepler.gl/utils';
import {LineChart, Filter, Bins} from '@kepler.gl/types';
import {Datasets} from '@kepler.gl/table';
import {ActionHandler, setFilterPlot} from '@kepler.gl/actions';

interface SliderInputProps {
  $flush?: boolean;
  $inputSize?: string;
}
const noop = () => {
    throw new Error("STUB");
};
const SliderInput = styled(Input)<SliderInputProps>`
  width: ${props => { throw new Error("STUB"); }}px;
  margin-left: ${props => { throw new Error("STUB"); }}px;
  font-size: ${props => { throw new Error("STUB"); }}; // 10px // 12px;
  padding: ${props => { throw new Error("STUB"); }}; // 4px 6px; // 6px 12px;
`;

interface SliderWrapperProps {
  $isRanged?: boolean;
  $showInput?: boolean;
}

const SliderWrapper = styled.div<SliderWrapperProps>`
  display: flex;
  position: relative;
  align-items: ${props => { throw new Error("STUB"); }};
`;

const RangeInputWrapper = styled.div`
  margin-top: 12px;
  display: flex;
  justify-content: space-between;
`;

interface RangeSliderProps {
  range?: number[];
  value0: number;
  value1: number;
  onChange?: (val: number[], e?: Event | null) => void; // TODO
  setFilterPlot?: ActionHandler<typeof setFilterPlot>;
  bins?: Bins;
  isRanged?: boolean;
  isEnlarged?: boolean;
  showInput?: boolean;
  inputTheme?: string;
  inputSize?: string;
  step?: number;
  sliderHandleWidth?: number;
  xAxis?: ElementType;
  subAnimations?: any[];
  timelineLabel?: string;

  timezone?: string | null;
  timeFormat?: string;
  playbackControlWidth?: number;
  lineChart?: LineChart;
  marks?: number[];
  plotType?: {
    [key: string]: any;
  };
  plotValue?: number[];

  animationWindow?: string;
  filter?: Filter;
  datasets?: Datasets;

  invertTrendColor?: boolean;
}

const RANGE_SLIDER_TIMELINE_PANEL_STYLE = {marginLeft: '-32px'};

RangeSliderFactory.deps = [RangePlotFactory, RangeSliderSubAnimationPanelFactory];

export default function RangeSliderFactory(
  RangePlot: ReturnType<typeof RangePlotFactory>,
  RangeSliderSubAnimationPanel: ReturnType<typeof RangeSliderSubAnimationPanelFactory>
): ComponentType<RangeSliderProps> {
  class RangeSlider extends Component<RangeSliderProps> {
    static defaultProps = {
      isEnlarged: false,
      isRanged: true,
      showInput: true,
      sliderHandleWidth: 12,
      inputTheme: '',
      inputSize: 'small',
      onChange: noop
    };

    static getDerivedStateFromProps(props, state) {
        throw new Error("STUB");
    }

    state = {
      value0: 0,
      value1: 1,
      prevValue0: 0,
      prevValue1: 1,
      width: 288
    };

    sliderContainer: HTMLDivElement | null = null;

    componentDidMount() {
        throw new Error("STUB");
    }

    componentWillUnmount() {
        throw new Error("STUB");
    }

    setSliderContainer: React.LegacyRef<HTMLDivElement> = element => {
        throw new Error("STUB");
    };
    inputValue0 = createRef<HTMLInputElement>();
    inputValue1 = createRef<HTMLInputElement>();
    value0Selector = props => { throw new Error("STUB"); };
    value1Selector = props => { throw new Error("STUB"); };
    filterValueSelector = createSelector(
      this.value0Selector,
      this.value1Selector,
      (value0, value1) => { throw new Error("STUB"); }
    );

    _isTimeFilter = () => {
        throw new Error("STUB");
    };

    _getDisplayRangeInfo = () => {
        throw new Error("STUB");
    };

    _getDisplayRange = () => {
        throw new Error("STUB");
    };

    _roundValToStep = val => {
        throw new Error("STUB");
    };

    _setRangeVal1 = val => {
        throw new Error("STUB");
    };

    _setRangeVal0 = val => {
        throw new Error("STUB");
    };

    _resize = () => {
        throw new Error("STUB");
    };

    _onChangeInput = (key, e) => {
        throw new Error("STUB");
    };

    _renderInput(key) {
      const setRange = key === 'value0' ? this._setRangeVal0 : this._setRangeVal1;
      const ref = key === 'value0' ? this.inputValue0 : this.inputValue1;
      const update = e => {
        if (!setRange(e.target.value)) {
          this.setState({[key]: this.state[key]});
        }
      };

      const onChange = this._onChangeInput.bind(this, key);

      return (
        <SliderInput
          className="kg-range-slider__input"
          type="number"
          ref={ref}
          id={`slider-input-${key}`}
          key={key}
          value={this.state[key]}
          onChange={onChange}
          onKeyPress={e => {
              throw new Error("STUB");
          }}
          onBlur={update}
          $flush={key === 'value0'}
          $inputSize={this.props.inputSize}
          secondary={this.props.inputTheme === 'secondary'}
        />
      );
    }

    // eslint-disable-next-line complexity
    render() {
      const {
        isRanged,
        showInput,
        bins,
        lineChart,
        plotType,
        invertTrendColor,
        range,
        onChange = noop,
        sliderHandleWidth,
        step,
        timezone,
        timeFormat,
        playbackControlWidth,
        setFilterPlot,
        animationWindow,
        subAnimations: subAnimations,
        filter,
        datasets
      } = this.props;

      const {width} = this.state;
      const plotWidth = Math.max(width - Number(sliderHandleWidth), 0);
      const hasPlot = plotType?.type;

      const {displayRange} = this._getDisplayRangeInfo();

      const rawValue = this.props.plotValue || this.filterValueSelector(this.props);
      const value =
        displayRange && Array.isArray(rawValue)
          ? (rawValue.map(v => { throw new Error("STUB"); }) as typeof rawValue)
          : rawValue;
      const scaledValue =
        subAnimations?.length && range
          ? scaleSourceDomainToDestination(value as [number, number], range as [number, number])
          : [0, 0];
      const commonPadding = `${Number(sliderHandleWidth) / 2}px`;
      return (
        <div
          className="kg-range-slider"
          style={{width: '100%', padding: `0 ${commonPadding}`}}
          ref={this.setSliderContainer}
        >
          {Array.isArray(range) && range.every(Number.isFinite) && (
            <>
              {hasPlot ? (
                <RangePlot
                  bins={bins}
                  lineChart={lineChart}
                  plotType={plotType}
                  invertTrendColor={invertTrendColor}
                  isEnlarged={this.props.isEnlarged}
                  onBrush={(val0, val1) => { throw new Error("STUB"); }}
                  marks={this.props.marks}
                  animationWindow={animationWindow}
                  filter={filter}
                  datasets={datasets}
                  range={displayRange || range}
                  value={value}
                  width={plotWidth}
                  isRanged={isRanged}
                  step={step}
                  timezone={timezone}
                  timeFormat={timeFormat}
                  playbackControlWidth={playbackControlWidth}
                  setFilterPlot={setFilterPlot}
                  style={{paddingLeft: commonPadding}}
                />
              ) : null}
              {subAnimations?.length ? (
                <RangeSliderSubAnimationPanel
                  subAnimations={subAnimations}
                  scaledValue={scaledValue}
                  style={RANGE_SLIDER_TIMELINE_PANEL_STYLE}
                />
              ) : null}
              <SliderWrapper
                className="kg-range-slider__slider"
                $isRanged={isRanged}
                $showInput={showInput}
              >
                {this.props.xAxis ? (
                  <div style={{height: '30px'}}>
                    <this.props.xAxis
                      width={plotWidth}
                      timezone={timezone}
                      domain={displayRange}
                      isEnlarged={this.props.isEnlarged}
                    />
                  </div>
                ) : null}
                <Slider
                  marks={this.props.marks}
                  isRanged={isRanged}
                  minValue={(displayRange || range)[0]}
                  maxValue={(displayRange || range)[1]}
                  value0={this.props.value0}
                  value1={this.props.value1}
                  step={step}
                  sliderHandleWidth={sliderHandleWidth}
                  onSlider0Change={this._setRangeVal0}
                  onSlider1Change={this._setRangeVal1}
                  onSliderBarChange={(val0, val1) => {
                      throw new Error("STUB");
                  }}
                  enableBarDrag
                />
                {!isRanged && showInput ? this._renderInput('value1') : null}
              </SliderWrapper>
              {isRanged && showInput ? (
                <RangeInputWrapper className="range-slider__input-group">
                  {this._renderInput('value0')}
                  {this._renderInput('value1')}
                </RangeInputWrapper>
              ) : null}
            </>
          )}
        </div>
      );
    }
  }

  polyfill(RangeSlider);

  return RangeSlider;
}
