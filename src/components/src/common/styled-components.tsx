// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {media} from '@kepler.gl/styles';
import {RGBColor} from '@kepler.gl/types';
import classnames from 'classnames';
import DatePicker from 'react-date-picker';
import TimePicker from 'react-time-picker';
import ReactTooltip, {TooltipProps} from 'react-tooltip';
import styled, {IStyledComponent} from 'styled-components';
import isPropValid from '@emotion/is-prop-valid';

import {BaseComponentProps} from '../types';

// This implements the default behavior from styled-components v5
export function shouldForwardProp(propName, target) {
    throw new Error("STUB");
}

export const SelectText = styled.span`
  color: ${props => { throw new Error("STUB"); }};
  font-size: ${props => { throw new Error("STUB"); }};
  font-weight: 400;

  i {
    font-size: 13px;
    margin-right: 6px;
  }
`;

export const SelectTextBold = styled(SelectText)`
  color: ${props => { throw new Error("STUB"); }};
  font-weight: 500;
`;

export const IconRoundSmall = styled.div`
  display: flex;
  width: 18px;
  height: 18px;
  border-radius: 9px;
  background-color: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  align-items: center;
  justify-content: center;

  &:hover {
    cursor: pointer;
    background-color: ${props => { throw new Error("STUB"); }};
  }
`;

export const CenterFlexbox = styled.div`
  display: flex;
  align-items: center;
`;

export const CenterVerticalFlexbox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const EndHorizontalFlexbox = styled.div`
  display: flex;
  flex-direction: row;
  align-items: end;
`;

export const SpaceBetweenFlexbox = styled.div`
  display: flex;
  justify-content: space-between;
  margin-left: -16px;
`;

export const SBFlexboxItem = styled.div`
  flex-grow: 1;
  margin-left: 16px;
`;

export const SBFlexboxNoMargin = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const PanelLabel = styled.label.attrs({
  className: 'side-panel-panel__label'
})`
  color: ${props => { throw new Error("STUB"); }};
  display: inline-block;
  font-size: 11px;
  font-weight: 400;
  margin-bottom: 4px;
  text-transform: capitalize;
`;

export const PanelLabelWrapper = styled.div.attrs({
  className: 'side-panel-panel__label-wrapper'
})`
  display: flex;
  align-items: self-start;
`;

export const PanelLabelBold = styled(PanelLabel)`
  font-weight: 500;
`;

export const PanelHeaderTitle = styled.span.attrs(props => { throw new Error("STUB"); })`
  color: ${props => { throw new Error("STUB"); }};
  font-size: 13px;
  letter-spacing: 0.43px;
  text-transform: capitalize;
`;

export const PanelHeaderContent = styled.div`
  display: flex;
  align-items: center;
  color: ${props => { throw new Error("STUB"); }};
  padding-left: 12px;

  .icon {
    color: ${props => { throw new Error("STUB"); }};
    display: flex;
    align-items: center;
    margin-right: 12px;
  }
`;

export const PanelContent = styled.div.attrs(props => { throw new Error("STUB"); })`
  background-color: ${props => { throw new Error("STUB"); }};
  padding: 12px;
`;

interface SidePanelSectionProps {
  disabled?: boolean;
}

export const SidePanelSection = styled.div.attrs(props => { throw new Error("STUB"); })<SidePanelSectionProps>`
  margin-bottom: 12px;

  opacity: ${props => { throw new Error("STUB"); }};
  pointer-events: ${props => { throw new Error("STUB"); }};
`;

export const SidePanelDivider = styled.div.attrs({
  className: 'side-panel-divider'
})`
  border-bottom: ${props => { throw new Error("STUB"); }} solid
    ${props => { throw new Error("STUB"); }};
  margin-bottom: ${props => { throw new Error("STUB"); }}px;
  height: ${props => { throw new Error("STUB"); }}px;
`;

type TooltipAttrsProps = {interactive?: boolean} & TooltipProps & BaseComponentProps;

export const Tooltip: IStyledComponent<'web', TooltipAttrsProps> = styled(
  ReactTooltip
)<TooltipProps>`
  &.__react_component_tooltip {
    font-size: ${props => { throw new Error("STUB"); }};
    font-weight: 400;
    padding: 10px 18px;
    box-shadow: ${props => { throw new Error("STUB"); }};

    &.type-dark {
      background-color: ${props => { throw new Error("STUB"); }};
      color: ${props => { throw new Error("STUB"); }};
      &.place-bottom {
        &:after {
          border-bottom-color: ${props => { throw new Error("STUB"); }};
        }
      }

      &.place-top {
        &:after {
          border-top-color: ${props => { throw new Error("STUB"); }};
        }
      }

      &.place-right {
        &:after {
          border-right-color: ${props => { throw new Error("STUB"); }};
        }
      }

      &.place-left {
        &:after {
          border-left-color: ${props => { throw new Error("STUB"); }};
        }
      }
    }
  }
`;

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  className?: string;
  ref?: React.ForwardedRef<HTMLElement>;
  children?: React.ReactNode;
  negative?: boolean;
  secondary?: boolean;
  link?: boolean;
  floating?: boolean;
  cta?: boolean;
  large?: boolean;
  small?: boolean;
  disabled?: boolean;
  width?: string;
  inactive?: boolean;
  size?: string;
};

// this needs to be an actual button to be able to set disabled attribute correctly
export const Button = styled.button.withConfig({shouldForwardProp}).attrs(props => { throw new Error("STUB"); })<ButtonProps>`
  align-items: center;
  background-color: ${props =>
    { throw new Error("STUB"); }};
  border-radius: ${props => { throw new Error("STUB"); }};
  color: ${props =>
    { throw new Error("STUB"); }};
  cursor: pointer;
  display: inline-flex;
  font-size: ${props =>
    { throw new Error("STUB"); }};
  font-weight: 500;
  font-family: ${props => { throw new Error("STUB"); }};
  justify-content: center;
  letter-spacing: 0.3px;
  line-height: 14px;
  outline: 0;
  padding: ${props => { throw new Error("STUB"); }};
  text-align: center;
  transition: ${props => { throw new Error("STUB"); }};
  vertical-align: middle;
  width: ${props => { throw new Error("STUB"); }};
  opacity: ${props => { throw new Error("STUB"); }};
  pointer-events: ${props => { throw new Error("STUB"); }};
  border: ${props =>
    { throw new Error("STUB"); }};
  &:hover,
  &:focus,
  &:active,
  &.active {
    background-color: ${props =>
      { throw new Error("STUB"); }};
    color: ${props =>
      { throw new Error("STUB"); }};
  }

  svg {
    margin-right: ${props => { throw new Error("STUB"); }};
  }
`;

interface InputProps {
  secondary?: boolean;
}

export const Input = styled.input.withConfig({shouldForwardProp})<InputProps>`
  ${props => { throw new Error("STUB"); }};
`;

export const InputLight = styled.input.withConfig({shouldForwardProp})`
  ${props => { throw new Error("STUB"); }};
`;

export const TextArea = styled.textarea.withConfig({shouldForwardProp})<InputProps>`
  ${props => { throw new Error("STUB"); }};
`;
export const TextAreaLight = styled.textarea.withConfig({shouldForwardProp})`
  ${props => { throw new Error("STUB"); }} height: auto;
  white-space: pre-wrap;
`;

export const InlineInput = styled(Input)`
  ${props => { throw new Error("STUB"); }};
`;

export interface StyledPanelHeaderProps {
  $active?: boolean;
  labelRCGColorValues?: RGBColor | null;
  warning?: boolean;
  isValid?: boolean;
}

export const StyledPanelHeader = styled.div.withConfig({shouldForwardProp})<StyledPanelHeaderProps>`
  background-color: ${props =>
    { throw new Error("STUB"); }};
  border-left: 3px solid
    rgb(
      ${props => { throw new Error("STUB"); }}
    );
  padding: 0 10px 0 0;
  height: ${props => { throw new Error("STUB"); }}px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: ${props => { throw new Error("STUB"); }};
  transition: ${props => { throw new Error("STUB"); }};
`;

interface StyledPanelDropdownProps {
  type?: string;
}

export const StyledPanelDropdown = styled.div<StyledPanelDropdownProps>`
  ${props => { throw new Error("STUB"); }}
  background-color: ${props =>
    { throw new Error("STUB"); }};
  overflow-y: auto;
  box-shadow: ${props => { throw new Error("STUB"); }};
  border-radius: ${props => { throw new Error("STUB"); }};
  max-height: 500px;
  position: relative;
  z-index: 999;
`;

export const ButtonGroup = styled.div`
  display: flex;
  .button {
    border-radius: 0;
    margin-left: 2px;
  }
  .button:first-child {
    border-bottom-left-radius: ${props => { throw new Error("STUB"); }};
    border-top-left-radius: ${props => { throw new Error("STUB"); }};
    margin-left: 0;
  }
  .button:last-child {
    border-bottom-right-radius: ${props => { throw new Error("STUB"); }};
    border-top-right-radius: ${props => { throw new Error("STUB"); }};
  }
`;

interface DatasetSquareProps {
  backgroundColor: RGBColor;
}

export const DatasetSquare = styled.div.withConfig({shouldForwardProp})<DatasetSquareProps>`
  display: inline-block;
  width: 10px;
  height: 10px;
  background-color: rgb(${props => { throw new Error("STUB"); }});
  margin-right: 12px;
`;

interface SelectionButtonProps {
  selected?: boolean;
}

export const SelectionButton = styled.div.withConfig({shouldForwardProp})<SelectionButtonProps>`
  position: relative;
  border-radius: 2px;
  border: 1px solid
    ${props =>
      { throw new Error("STUB"); }};
  color: ${props =>
    { throw new Error("STUB"); }};
  background-color: ${props =>
    { throw new Error("STUB"); }};

  cursor: pointer;
  font-weight: 500;
  margin-right: 6px;
  padding: 6px 16px;

  &:hover {
    color: ${props => { throw new Error("STUB"); }};
    border: 1px solid ${props => { throw new Error("STUB"); }};
  }
`;

export const StyledTable = styled.table`
  width: 100%;
  border-spacing: 0;

  thead {
    tr th {
      background: ${props => { throw new Error("STUB"); }};
      color: ${props => { throw new Error("STUB"); }};
      padding: 18px 12px;
      text-align: start;
    }
  }

  tbody {
    tr td {
      border-bottom: ${props => { throw new Error("STUB"); }};
      padding: 12px;
    }
  }
`;

export const StyledModalContent = styled.div`
  background: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  display: flex;
  flex-direction: row;
  font-size: 10px;
  padding: 24px ${props => { throw new Error("STUB"); }};
  margin: 0 -${props => { throw new Error("STUB"); }};
  justify-content: space-between;
  ${media.portable`
    flex-direction: column;
    padding: 16px ${props => { throw new Error("STUB"); }};
    margin: 0 -${props => { throw new Error("STUB"); }};
  `};
`;

export const StyledModalVerticalPanel = styled.div.attrs({
  className: 'modal-vertical-panel'
})`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  font-size: 12px;

  .modal-section:first-child {
    margin-top: 24px;
    ${media.palm`
      margin-top: 0;
    `};
  }

  input {
    margin-right: 8px;
  }
`;

export const StyledModalSection = styled.div.attrs(({className}) => { throw new Error("STUB"); })`
  margin-bottom: 32px;

  .modal-section-title {
    font-weight: 500;
  }
  .modal-section-subtitle {
    color: ${props => { throw new Error("STUB"); }};
  }

  input {
    margin-top: 8px;
  }

  ${media.portable`
    margin-bottom: 24px;
  `};
  ${media.palm`
    margin-bottom: 16px;
  `};
`;

interface StyledModalInputFootnoteProps {
  error?: boolean;
}

export const StyledModalInputFootnote = styled.div.attrs({
  className: 'modal-input__footnote'
})<StyledModalInputFootnoteProps>`
  display: flex;
  justify-content: flex-end;
  color: ${props => { throw new Error("STUB"); }};
  font-size: 10px;
`;
/**
 * Newer versions of mapbox.gl display an error message banner on top of the map by default
 * which will cause the map to display points in the wrong locations
 * This workaround will hide the error banner.
 */
export const StyledMapContainer = styled.div`
  width: 100%;
  height: 100%;
  .maplibregl-map {
    .maplibregl-missing-css {
      display: none;
    }
    .maplibregl-ctrl-attrib {
      display: none;
    }
  }
  .mapboxgl-map {
    .mapboxgl-missing-css {
      display: none;
    }
    .mapboxgl-ctrl-attrib {
      display: none;
    }
  }
`;

export type StyledAttributionProps = {
  mapLibCssClass: string;
  mapLibAttributionCssClass: string;
};

export const StyledAttribution = styled.div
  .withConfig({
    shouldForwardProp: prop => { throw new Error("STUB"); }
  })
  .attrs<StyledAttributionProps>(props => { throw new Error("STUB"); })<StyledAttributionProps>`
  bottom: 0;
  right: 0;
  position: absolute;
  display: block;
  margin: 0 10px 6px;
  z-index: 1;
  .attrition-link {
    display: flex;
    align-items: center;
    margin-left: 10px;

    a,
    .pipe-separator {
      margin-right: 2px;
      color: ${props => { throw new Error("STUB"); }};
    }

    .pipe-separator {
      text-decoration: none;
    }
  }

  .attrition-logo {
    display: flex;
    font-size: 10px;
    justify-content: flex-end;
    align-items: center;
    color: ${props => { throw new Error("STUB"); }};

    a.${props => { throw new Error("STUB"); }}-ctrl-logo {
      width: 72px;
      margin-left: 4px;
      background-size: contain;
    }
  }
  a,
  .pipe-separator {
    font-size: 10px;
  }

  ${media.palm`
    .attrition-logo a {
      width: 60px;
    }

    .attrition-link {
      line-height: 1em;
    }
  `};
`;

export interface StyledExportSectionProps {
  disabled?: boolean;
}

export const StyledExportSection = styled.div<StyledExportSectionProps>`
  display: flex;
  flex-direction: row;
  margin: 35px 0;
  width: 100%;
  color: ${props => { throw new Error("STUB"); }};
  font-size: 12px;
  opacity: ${props => { throw new Error("STUB"); }};
  pointer-events: ${props => { throw new Error("STUB"); }};

  .description {
    width: 185px;
    .title {
      font-weight: 500;
      font-family: ${props => { throw new Error("STUB"); }};
    }
    .subtitle {
      color: ${props => { throw new Error("STUB"); }};
      font-size: 11px;
    }
  }
  .warning {
    color: ${props => { throw new Error("STUB"); }};
    font-weight: 500;
  }
  .description.full {
    width: 100%;
  }
  .selection {
    display: flex;
    flex-wrap: wrap;
    flex: 1;
    padding-left: 50px;

    select {
      background-color: white;
      border-radius: 1px;
      display: inline-block;
      font: inherit;
      line-height: 1.5em;
      padding: 0.5em 3.5em 0.5em 1em;
      margin: 0;
      box-sizing: border-box;
      appearance: none;
      width: 250px;
      height: 36px;

      background-image: linear-gradient(45deg, transparent 50%, gray 50%),
        linear-gradient(135deg, gray 50%, transparent 50%), linear-gradient(to right, #ccc, #ccc);
      background-position: calc(100% - 20px) calc(1em + 2px), calc(100% - 15px) calc(1em + 2px),
        calc(100% - 2.5em) 4.5em;
      background-size: 5px 5px, 5px 5px, 1px 1.5em;
      background-repeat: no-repeat;
    }

    select:focus {
      background-image: linear-gradient(45deg, green 50%, transparent 50%),
        linear-gradient(135deg, transparent 50%, green 50%), linear-gradient(to right, #ccc, #ccc);
      background-position: calc(100% - 15px) 1em, calc(100% - 20px) 1em, calc(100% - 2.5em) 4.5em;
      background-size: 5px 5px, 5px 5px, 1px 1.5em;
      background-repeat: no-repeat;
      border-color: green;
      outline: 0;
    }
  }
`;

export const StyledFilteredOption = styled(SelectionButton)`
  align-items: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin: 4px;
  padding: 8px 12px;
  width: 140px;

  .filter-option-title {
    color: ${props => { throw new Error("STUB"); }};
    font-size: 12px;
    font-weight: 500;
  }
  .filter-option-subtitle {
    color: ${props => { throw new Error("STUB"); }};
    font-size: 11px;
  }
`;

export const StyledType = styled(SelectionButton)`
  height: 100px;
  margin: 4px;
  padding: 6px 10px;
  width: 100px;
`;

export const WidgetContainer = styled.div`
  z-index: 1;
`;

export const BottomWidgetInner = styled.div`
  background-color: ${props => { throw new Error("STUB"); }};
  padding: ${props => { throw new Error("STUB"); }};
  position: relative;
  margin-top: ${props => { throw new Error("STUB"); }}px;

  ${media.portable`
    border-top: 1px solid ${props => { throw new Error("STUB"); }};
    border-left: 1px solid ${props => { throw new Error("STUB"); }};
    padding: 12px 12px;
    margin-top: 0;
  `}
`;

interface MapControlButtonProps {
  active?: boolean;
}

export const MapControlButton = styled(Button)
  .withConfig({
    shouldForwardProp: prop => { throw new Error("STUB"); }
  })
  .attrs(props => { throw new Error("STUB"); })<MapControlButtonProps>`
  box-shadow: 0 6px 12px 0 rgba(0, 0, 0, 0.16);
  height: 32px;
  width: 32px;
  padding: 0;
  border-radius: ${props => { throw new Error("STUB"); }};
  background-color: ${props =>
    { throw new Error("STUB"); }};
  color: ${props =>
    { throw new Error("STUB"); }};
  border: ${props =>
    { throw new Error("STUB"); }};

  &:hover,
  &:focus,
  &:active,
  &.active {
    background-color: ${props => { throw new Error("STUB"); }};
    color: ${props => { throw new Error("STUB"); }};
    border: ${props => { throw new Error("STUB"); }};
  }
  svg {
    margin-right: 0;
  }
`;

export const StyledFilterContent = styled.div`
  background-color: ${props => { throw new Error("STUB"); }};
  padding: 12px;
`;

export const TruncatedTitleText = styled.div`
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
`;

export const CheckMark = styled.span.attrs({
  className: 'checkbox-inner'
})`
  background-color: ${props => { throw new Error("STUB"); }};
  position: absolute;
  top: 0;
  right: 0;
  display: block;
  width: 10px;
  height: 10px;
  border-top-left-radius: 2px;

  &:after {
    position: absolute;
    display: table;
    border: 1px solid #fff;
    border-top: 0;
    border-left: 0;
    transform: rotate(45deg) scale(1) translate(-50%, -50%);
    opacity: 1;
    content: ' ';
    top: 40%;
    left: 30%;
    width: 3.2px;
    height: 6.22px;
  }
`;

export const StyledTimePicker = styled(TimePicker)`
  .react-time-picker {
    display: inline-flex;
    position: relative;
    font-family: ${props => { throw new Error("STUB"); }};
    font-size: ${props => { throw new Error("STUB"); }};
    background-color: ${props => { throw new Error("STUB"); }};
    color: ${props => { throw new Error("STUB"); }};
  }
  .react-time-picker,
  .react-time-picker *,
  .react-time-picker *:before,
  .react-time-picker *:after {
    -moz-box-sizing: border-box;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
  }
  .react-time-picker__wrapper {
    display: flex;
    flex-grow: 1;
    flex-shrink: 0;
    background-color: ${props => { throw new Error("STUB"); }};
    border-radius: 4px;
    width: 110px;
    white-space: nowrap;
  }
  .react-time-picker__wrapper:hover {
    background-color: ${props => { throw new Error("STUB"); }};
  }
  .react-time-picker__inputGroup {
    min-width: calc((4px * 3) + 0.54em * 6 + 0.217em * 2);
    flex-grow: 1;
    padding: 4px 2px;
    box-sizing: content-box;
    display: flex;
    justify-content: end;
    align-items: center;
    height: 24px;
  }
  .react-time-picker__inputGroup__divider {
    padding: 1px 0;
    white-space: pre;
  }
  .react-time-picker__inputGroup__divider,
  .react-time-picker__inputGroup__leadingZero {
    display: inline-block;
    color: ${props => { throw new Error("STUB"); }};
    font-family: ${props => { throw new Error("STUB"); }};
    font-size: ${props => { throw new Error("STUB"); }};
    font-weight: 400;
  }
  .react-time-picker__inputGroup__input {
    min-width: 0.54em;
    height: 100%;
    position: relative;
    padding: 0 1px;
    border: 0;
    background: transparent;
    color: ${props => { throw new Error("STUB"); }};
    font-family: ${props => { throw new Error("STUB"); }};
    font-size: ${props => { throw new Error("STUB"); }};
    box-sizing: content-box;
    -webkit-appearance: textfield;
    -moz-appearance: textfield;
    appearance: textfield;
  }
  .react-time-picker__inputGroup__input:focus {
    outline: none;
  }
  .react-time-picker__inputGroup__input::-webkit-outer-spin-button,
  .react-time-picker__inputGroup__input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    margin: 0;
  }
  .react-time-picker__inputGroup__input--hasLeadingZero {
    margin-left: -0.54em;
    padding-left: calc(1px + 0.54em);
  }
  .react-time-picker__inputGroup__amPm {
    max-width: 37px;
    font: inherit;
    font-weight: 400;
    -webkit-appearance: menulist;
    -moz-appearance: menulist;
    appearance: menulist;
    font-size: ${props => { throw new Error("STUB"); }};
  }
  .react-time-picker__button {
    border: 0;
    background-color: ${props => { throw new Error("STUB"); }};
    padding: 4px 6px;
  }
  .react-time-picker__button:enabled {
    cursor: pointer;
  }
  .react-time-picker__button svg {
    display: inherit;
  }
  .react-time-picker__clock--closed,
  .react-time-picker__clear-button {
    display: none;
  }
`;

export const StyledDatePicker = styled(DatePicker)`
  .react-date-picker {
    display: inline-flex;
    position: relative;
    font-family: ${props => { throw new Error("STUB"); }};
    font-size: ${props => { throw new Error("STUB"); }};
  }
  .react-date-picker,
  .react-date-picker *,
  .react-date-picker *:before,
  .react-date-picker *:after {
    -moz-box-sizing: border-box;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
  }
  .react-date-picker__wrapper {
    display: flex;
    flex-grow: 1;
    flex-shrink: 0;
    width: 108px;
    white-space: nowrap;
    border-radius: 4px;
  }
  .react-date-picker__inputGroup {
    min-width: calc((4px * 3) + 0.54em * 8 + 0.217em * 2);
    flex-grow: 1;
    padding: 4px 9px;
    box-sizing: content-box;
    background-color: ${props => { throw new Error("STUB"); }};
    display: flex;
    justify-content: end;
    align-items: center;
    height: 22px;
    border: 1px solid ${props => { throw new Error("STUB"); }};
    border-radius: 4px;
  }

  .react-date-picker__inputGroup:hover {
    background-color: ${props => { throw new Error("STUB"); }};
  }
  .react-date-picker__inputGroup__divider {
    padding: 1px 0;
    white-space: pre;
    color: ${props => { throw new Error("STUB"); }};
  }
  .react-date-picker__inputGroup__divider,
  .react-date-picker__inputGroup__leadingZero {
    display: inline-block;
  }
  .react-date-picker__inputGroup__input {
    min-width: 0.54em;
    height: 100%;
    position: relative;
    padding: 0 1px;
    border: 0;
    background: none;
    color: ${props => { throw new Error("STUB"); }};
    font: inherit;
    font-size: ${props => { throw new Error("STUB"); }};
    box-sizing: content-box;
    -webkit-appearance: textfield;
    -moz-appearance: textfield;
    appearance: textfield;
  }
  .react-date-picker__inputGroup__input:focus {
    outline: none;
  }
  .react-date-picker__inputGroup__input::-webkit-outer-spin-button,
  .react-date-picker__inputGroup__input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    margin: 0;
  }
  .react-date-picker__inputGroup__input:invalid {
    background: ${props => { throw new Error("STUB"); }};
  }
  .react-date-picker__inputGroup__input--hasLeadingZero {
    margin-left: -0.54em;
    padding-left: calc(1px + 0.54em);
  }
  .react-date-picker__calendar {
    width: 257px;
    max-width: 100vw;
    z-index: 11;
    color: ${props => { throw new Error("STUB"); }};
    inset: auto !important;
  }
  .react-date-picker__calendar--closed {
    display: none;
  }
  .react-date-picker__calendar .react-calendar {
    border-width: thin;
  }
  .react-date-picker__button {
    display: none;
  }
  .react-calendar {
    width: 256px;
    max-width: 100%;
    color: ${props => { throw new Error("STUB"); }};
    background: ${props => { throw new Error("STUB"); }};
    border-radius: 0px 4px 4px 4px;
    font-family: ${props => { throw new Error("STUB"); }};
    line-height: 1.125em;
    padding: 16px;
  }
  .react-calendar,
  .react-calendar *,
  .react-calendar *:before,
  .react-calendar *:after {
    -moz-box-sizing: border-box;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
  }
  .react-calendar button {
    margin: 0;
    border: 0;
    outline: none;
  }
  .react-calendar buttom:enabled {
    color: ${props => { throw new Error("STUB"); }};
  }
  .react-calendar button:enabled:hover {
    cursor: pointer;
  }
  .react-calendar__navigation {
    display: flex;
    height: 25px;
    margin-bottom: 1em;
  }
  .react-calendar__navigation button {
    min-width: 25px;
    background: none;
  }
  .react-calendar__navigation button:enabled:hover,
  .react-calendar__navigation button:enabled:focus {
    background-color: ${props => { throw new Error("STUB"); }};
  }
  .react-calendar__month-view__weekdays {
    text-align: center;
    text-transform: uppercase;
    font-weight: bold;
  }
  .react-calendar__month-view__weekdays__weekday {
    color: ${props => { throw new Error("STUB"); }};
    padding: 0.5em;
    font-size: ${props => { throw new Error("STUB"); }};
    abbr {
      text-decoration: none;
    }
  }
  .react-calendar__month-view__weekNumbers .react-calendar__tile {
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
  }
  .react-calendar__month-view__days__day--weekend {
    color: ${props => { throw new Error("STUB"); }};
  }
  .react-calendar__month-view__days__day--neighboringMonth {
    color: ${props => { throw new Error("STUB"); }};
    opacity: 0.4;
  }
  .react-calendar__navigation__label__labelText,
  .react-calendar__navigation__arrow {
    color: ${props => { throw new Error("STUB"); }};
  }
  .react-calendar__year-view .react-calendar__tile,
  .react-calendar__decade-view .react-calendar__tile,
  .react-calendar__century-view .react-calendar__tile {
    padding: 2em 0.5em;
  }
  .react-calendar__tile {
    color: ${props => { throw new Error("STUB"); }};
    max-width: 100%;
    padding: 6px 4px;
    background: none;
    text-align: center;
    font-size: ${props => { throw new Error("STUB"); }};
    height: 30px;
  }
  .react-calendar__tile:enabled:hover,
  .react-calendar__tile:enabled:focus {
    background-color: ${props => { throw new Error("STUB"); }};
    color: ${props => { throw new Error("STUB"); }};
  }
  .react-calendar__tile--now:enabled:hover,
  .react-calendar__tile--now:enabled:focus {
    background: ${props => { throw new Error("STUB"); }};
    color: ${props => { throw new Error("STUB"); }};
  }
  .react-calendar__tile--hasActive {
    background: ${props => { throw new Error("STUB"); }};
  }
  .react-calendar__tile--hasActive:enabled:hover,
  .react-calendar__tile--hasActive:enabled:focus {
    background: ${props => { throw new Error("STUB"); }};
    color: ${props => { throw new Error("STUB"); }};
  }
  .react-calendar__tile--active {
    background: ${props => { throw new Error("STUB"); }};
    color: ${props => { throw new Error("STUB"); }};
    border-radius: 4px;
  }
  .react-calendar__tile--active:enabled:hover,
  .react-calendar__tile--active:enabled:focus {
    background: ${props => { throw new Error("STUB"); }};
  }
  .calendar__navigation__label__labelText {
    сolor: ${props => { throw new Error("STUB"); }};
  }
`;
