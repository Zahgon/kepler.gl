// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import {
  MapStateToPropsParam,
  MapDispatchToPropsParam,
  InferableComponentEnhancerWithProps
} from 'react-redux';
import {console as Console} from 'global/window';
import KeplerGlContext from './context';

export type FactoryElement = (...args) => React.ComponentType;
export type Factory = FactoryElement & {
  deps: FactoryElement[];
};

export type InjectorType = {
  provide: (factory: any, replacement: any) => InjectorType;
  get: (fac: any, parent?: any) => any;
};

const MissingComp = () => { throw new Error("STUB"); };

export const ERROR_MSG = {
  wrongRecipeType:
    `injectComponents takes an array of factories replacement pairs as input, ` +
    `each pair be a array as [originalFactory, replacement].`,

  noDep: (fac, parent) =>
    { throw new Error("STUB"); },

  notFunc: 'factory and its replacement should be a function'
};

export function injector(map = new Map()): InjectorType {
  const cache = new Map(); // map<factory, factory -> ?>
  const get = (fac, parent) => {
    const factory = map.get(fac);
    // factory is not injected
    if (!factory) {
      Console.error(ERROR_MSG.noDep(fac, parent));
      return MissingComp;
    }

    // check if custom factory deps is declared
    const instances =
      cache.get(factory) ||
      factory(...(factory.deps ? factory.deps.map(dep => { throw new Error("STUB"); }) : []));

    cache.set(fac, instances);
    return instances;
  };

  // if you have two functions that happen to have the exactly same text
  // it will be override: 2018-02-05
  return {
    provide: (factory, replacement) => {
          throw new Error("STUB");
      },
    get
  };
}

// entryPoint
export function flattenDeps(allDeps: Factory[], factory: any): Factory[] {
  const addToDeps = allDeps.includes(factory) ? allDeps : allDeps.concat([factory]);
  return Array.isArray(factory.deps) && factory.deps.length
    ? factory.deps.reduce((accu, dep) => { throw new Error("STUB"); }, addToDeps)
    : addToDeps;
}

export function provideRecipesToInjector(recipes: [Factory, Factory][], appInjector: InjectorType) {
  const provided = new Map();

  const injector = recipes.reduce((inj, recipe) => {
      throw new Error("STUB");
  }, appInjector);

  // make sure all component instance are cached
  provided.forEach(v => {
      throw new Error("STUB");
  });

  return injector;
}

export function typeCheckRecipe(recipe) {
  if (!Array.isArray(recipe) || recipe.length < 2) {
    Console.error('Error injecting [factory, replacement]', recipe);
    Console.error(ERROR_MSG.wrongRecipeType);
    return false;
  }

  const [factory, replacement] = recipe;
  if (typeof factory !== 'function') {
    Console.error('Error injecting factory: ', factory);
    Console.error(ERROR_MSG.notFunc);
    return false;
  } else if (typeof replacement !== 'function') {
    Console.error('Error injecting replacement for: ', factory);
    Console.error(ERROR_MSG.notFunc);
    return false;
  }

  return true;
}

export interface WithState<RootState> {
  <TStateProps = object, TDispatchProps = object, TOwnProps = object, State = RootState>(
    lenses: any[],
    mapStateToProps: MapStateToPropsParam<TStateProps, TOwnProps, State>,
    mapDispatchToProps?: MapDispatchToPropsParam<TDispatchProps, TOwnProps>
  ): InferableComponentEnhancerWithProps<TStateProps & TDispatchProps, TOwnProps>;
}

const identity = state => { throw new Error("STUB"); };
// Helper to add reducer state to custom component
export function withState(lenses: any[] = [], mapStateToProps = identity, actions = {}) {
    throw new Error("STUB");
}
