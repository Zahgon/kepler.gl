// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import classnames from 'classnames';
import React, {ChangeEventHandler, FC, FocusEventHandler, ReactNode, useCallback} from 'react';
import styled from 'styled-components';
import {shouldForwardProp} from './styled-components';

function noop() {
    throw new Error("STUB");
}

interface StyledSwitchInputProps {
  secondary?: boolean;
}

const StyledSwitchInput = styled.label.withConfig({shouldForwardProp})<StyledSwitchInputProps>`
  ${props => { throw new Error("STUB"); }};
`;

const StyledCheckboxInput = styled.label.withConfig({shouldForwardProp})`
  ${props => { throw new Error("STUB"); }};
`;

const StyledRadioInput = styled.label.withConfig({shouldForwardProp})<StyledSwitchInputProps>`
  ${props => { throw new Error("STUB"); }};
`;

const HiddenInput = styled.input.withConfig({shouldForwardProp})`
  position: absolute;
  opacity: 0;
`;

interface StyledCheckboxProps {
  type?: string;
  disabled?: boolean;
}

const StyledCheckbox = styled.div.withConfig({shouldForwardProp})<StyledCheckboxProps>`
  display: flex;
  min-height: ${props => { throw new Error("STUB"); }}px;
  margin-left: ${props => { throw new Error("STUB"); }}px;
  ${props =>
    { throw new Error("STUB"); }}
`;

interface CheckboxProps {
  id: string;
  type?: string;
  label?: ReactNode;
  name?: string;
  className?: string;
  value?: string | 'indeterminate';
  checked?: boolean;
  disabled?: boolean;

  error?: string;
  switch?: boolean;
  activeColor?: string;
  secondary?: boolean;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onFocus?: FocusEventHandler<HTMLInputElement>;
}

const Checkbox: FC<CheckboxProps> = ({
  id,
  type,
  label = '',
  name,
  className,
  value,
  checked = false,
  disabled = false,
  secondary,
  onBlur = noop,
  onChange = noop,
  onFocus = noop
}) => {
    throw new Error("STUB");
};

export default Checkbox;
