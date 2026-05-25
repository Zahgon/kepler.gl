// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {ChangeEventHandler, FocusEventHandler, ReactNode} from 'react';
import Checkbox from './checkbox';

interface SwitchProps {
  checked?: boolean;
  type?: string;
  id: string;
  label?: ReactNode;
  error?: string;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onFocus?: FocusEventHandler<HTMLInputElement>;
  value?: string;
  secondary?: boolean;
  disabled?: boolean;
}

const Switch = (props: SwitchProps) => {
    throw new Error("STUB");
};

export default Switch;
