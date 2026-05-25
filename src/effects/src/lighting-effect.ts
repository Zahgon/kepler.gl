// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {AmbientLight, _SunLight as SunLight} from '@deck.gl/core';
import moment from 'moment-timezone';

import {LIGHT_AND_SHADOW_EFFECT, DEFAULT_LIGHT_AND_SHADOW_PROPS} from '@kepler.gl/constants';
import {normalizeColor} from '@kepler.gl/utils';
import {EffectProps, EffectPropsPartial} from '@kepler.gl/types';

import Effect from './effect';
import CustomDeckLightingEffect from './custom-deck-lighting-effect';

const LIGHT_AND_SHADOW_EFFECT_DESC = {
  ...LIGHT_AND_SHADOW_EFFECT,
  class: null
};

class LightingEffect extends Effect {
  // deckEffect: PostProcessEffect | LightingEffect | null;

  constructor(props: EffectPropsPartial) {
    super(props);
  }

  _initializeEffect() {
      throw new Error("STUB");
  }

  getDefaultProps(props: EffectPropsPartial = {}): EffectProps {
    return super.getDefaultProps({type: LIGHT_AND_SHADOW_EFFECT_DESC.type, ...props});
  }

  setProps(props: EffectPropsPartial) {
    super.setProps(props);

    // any uniform updated?
    if (props.parameters) {
      const {parameters} = this;

      if (this.type === LIGHT_AND_SHADOW_EFFECT_DESC.type) {
        /** @type {LightingEffect} */
        const effect = this.deckEffect;
        if (effect) {
          effect.shadowColor = [
            ...normalizeColor(parameters.shadowColor),
            parameters.shadowIntensity
          ];

          effect.ambientLight.intensity = parameters.ambientLightIntensity;
          effect.ambientLight.color = parameters.ambientLightColor.slice();

          const sunLight = effect.directionalLights[0];
          if (sunLight) {
            sunLight.intensity = parameters.sunLightIntensity;
            sunLight.color = parameters.sunLightColor.slice();
            sunLight.timestamp = parameters.timestamp;
          }
        }
      }
    }
  }
}

export default LightingEffect;
