// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {validateEffectParameters} from '@kepler.gl/utils';
import {generateHashId} from '@kepler.gl/common-utils';
import {
  Effect as EffectInterface,
  EffectProps,
  EffectPropsPartial,
  EffectParameterDescription
} from '@kepler.gl/types';
import {
  DEFAULT_POST_PROCESSING_EFFECT_TYPE,
  POSTPROCESSING_EFFECTS,
  LIGHT_AND_SHADOW_EFFECT
} from '@kepler.gl/constants';

export class Effect implements EffectInterface {
  id: string;
  type: string;
  isEnabled: boolean;
  // effect specific parameters for a deck.gl effect (uniforms)
  parameters: {[key: string]: any};
  // runtime props
  isConfigActive: boolean;
  isJsonEditorActive: boolean;
  deckEffect: any;
  _uiConfig: EffectParameterDescription[];

  constructor(props: EffectPropsPartial = {}) {
      throw new Error("STUB");
  }

  _initializeEffect() {
      throw new Error("STUB");
  }

  clone(): Effect {
    const props = this.getDefaultProps(this);
    return new (this.constructor as new (props: EffectPropsPartial) => this)(props);
  }

  getDefaultProps(props: EffectPropsPartial = {}): EffectProps {
    return {
      id: props.id || `e_${generateHashId(6)}`,
      type: props.type || DEFAULT_POST_PROCESSING_EFFECT_TYPE,
      isEnabled: props.isEnabled ?? true,
      isConfigActive: props.isConfigActive ?? true,
      isJsonEditorActive: props.isJsonEditorActive ?? false,
      parameters: {...props.parameters}
    };
  }

  setProps(props: EffectPropsPartial) {
    this.id = props.id ?? this.id;
    this.type = props.type ?? this.type;
    this.isEnabled = props.isEnabled ?? this.isEnabled;
    this.isConfigActive = props.isConfigActive ?? this.isConfigActive;
    this.isJsonEditorActive = props.isJsonEditorActive ?? this.isJsonEditorActive;
    this.parameters = {
      ...this.parameters,
      ...validateEffectParameters(props.parameters, this._uiConfig)
    };
  }

  isValidToSave() {
    return Boolean(this.type && this.id && this.deckEffect);
  }

  /**
   * Effect specific list of configurable parameters.
   * @returns All parameters are in preffered order.
   */
  getParameterDescriptions() {
      throw new Error("STUB");
  }
}

export default Effect;
