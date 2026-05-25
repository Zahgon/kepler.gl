// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {POSTPROCESSING_EFFECTS, DEFAULT_POST_PROCESSING_EFFECT_TYPE} from '@kepler.gl/constants';
import {EffectPropsPartial} from '@kepler.gl/types';

import Effect from './effect';
import {DeckSurfaceFogEffect, SurfaceFogProps} from './shader-passes/surface-fog';

class SurfaceFogEffect extends Effect {
  constructor(props: EffectPropsPartial) {
    super(props);
  }

  _initializeEffect() {
      throw new Error("STUB");
  }

  getDefaultProps(props: EffectPropsPartial = {}) {
    return super.getDefaultProps({type: DEFAULT_POST_PROCESSING_EFFECT_TYPE, ...props});
  }

  setProps(props: EffectPropsPartial) {
    super.setProps(props);

    if (props.parameters) {
      const {
        animateHeight: _animateHeight,
        heightEnd: _heightEnd,
        linearEasing: _linearEasing,
        ...deckParams
      } = this.parameters;
      this.deckEffect?.setProps(deckParams);
    }
  }
}

export default SurfaceFogEffect;
