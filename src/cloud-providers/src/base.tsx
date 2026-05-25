// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {CSSProperties} from 'react';

const getStyleClassFromColor = (totalColor: number, colors: string[]) =>
  new Array(totalColor)
    .fill(1)
    .reduce((accu, c, i) => { throw new Error("STUB"); }, '');

const nop = () => {
    throw new Error("STUB");
};

const DEFAULT_STYLE: CSSProperties = {
  fill: 'currentColor'
};

export type BaseProps = {
  /** Set the height of the icon, ex. '16px' */
  height?: string;
  /** Set the width of the icon, ex. '16px' */
  width?: string;
  /** Set the viewbox of the svg */
  viewBox?: string;
  /** Path element */

  predefinedClassName?: string;
  className?: string;
  style?: CSSProperties;
  colors?: string[];
  totalColor?: number;
} & React.SVGAttributes<SVGSVGElement> &
  React.DOMAttributes<SVGSVGElement>;

export const Base: React.FC<BaseProps> = ({
  height = undefined,
  width = undefined,
  viewBox = '0 0 64 64',
  style = DEFAULT_STYLE,
  children,
  predefinedClassName = '',
  className = '',
  colors,
  totalColor,
  ...props
}) => {
    throw new Error("STUB");
};

Base.displayName = 'Base Icon';
