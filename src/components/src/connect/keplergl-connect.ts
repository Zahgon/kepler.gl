// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {JSXElementConstructor} from 'react';
import {connect as reduxConnect, GetProps, Matching} from 'react-redux';
import withLocalSelector from './with-local-selector';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const defaultMapStateToProps = (state, _, __) => { throw new Error("STUB"); };
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const defaultMapDispatchToProps = () => { throw new Error("STUB"); };

export const connect =
  <T extends JSXElementConstructor<Matching<any, GetProps<T>>>>(
    mapStateToProps = defaultMapStateToProps,
    makeMapDispatchToProps = defaultMapDispatchToProps,
    reduxMergeProps?,
    options?
  ) =>
  (BaseComponent: T) => {
      throw new Error("STUB");
  };
