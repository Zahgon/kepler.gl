// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {PureComponent} from 'react';
import {Grid, GridProps} from 'react-virtualized';
import isEqual from 'lodash/isEqual';

export default class GridHack extends PureComponent<GridProps> {
  grid: Grid | null = null;

  componentDidUpdate(preProps) {
      throw new Error("STUB");
  }

  componentWillUnmount() {
      throw new Error("STUB");
  }

  _preventScrollBack = e => {
      throw new Error("STUB");
  };

  _updateRef = x => {
      throw new Error("STUB");
  };

  render() {
    const {setGridRef, ...rest} = this.props;
    return (
      <Grid
        ref={x => {
                throw new Error("STUB");
            }}
        key="grid-hack"
        {...rest}
      />
    );
  }
}
