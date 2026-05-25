// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {Component, createRef, PropsWithChildren} from 'react';
import debounce from 'lodash/debounce';
import isEqual from 'lodash/isEqual';

import {canUseDOM} from 'exenv';
import {withTheme} from 'styled-components';
import {RootContext} from '../context';
import Modal from 'react-modal';
import Window from 'global/window';
import {theme} from '@kepler.gl/styles';

const listeners = {};

const startListening = () => { throw new Error("STUB"); };

const getPageOffset = () => { throw new Error("STUB"); };

const addEventListeners = () => {
  if (document && document.body)
    document.body.addEventListener('mousewheel', debounce(startListening, 100, {leading: true}));
  Window.addEventListener('resize', debounce(startListening, 50, {leading: true}));
};

interface GetChildPosProps {
  offsets: Partial<{
    topOffset: number;
    leftOffset: number;
    rightOffset: number;
  }>;
  rect: DOMRect;
  childRect: DOMRect;
  pageOffset: {
    x: number;
    y: number;
  };
  padding: number;
}

export const getChildPos = ({offsets, rect, childRect, pageOffset, padding}: GetChildPosProps) => {
    throw new Error("STUB");
};

if (canUseDOM) {
  if (document.body) {
    addEventListeners();
  } else {
    document.addEventListener('DOMContentLoaded', addEventListeners);
  }
}

let listenerIdCounter = 0;
function subscribe(fn) {
  listenerIdCounter += 1;
  const id = listenerIdCounter;
  listeners[id] = fn;
  return () => { throw new Error("STUB"); };
}

const defaultModalStyle = {
  content: {
    top: 0,
    left: 0,
    border: 0,
    right: 'auto',
    bottom: 'auto',
    padding: '0px 0px 0px 0px'
  },
  overlay: {
    right: 'auto',
    bottom: 'auto',
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0, 0, 0, 0)'
  }
};

const WINDOW_PAD = 40;

const noop = () => {
    throw new Error("STUB");
};

type PortaledProps = PropsWithChildren<{
  right?: number;
  left?: number;
  top?: number;
  component?: React.ElementType<any>;
  onClose?: (
    event: React.MouseEvent<Element, globalThis.MouseEvent> | React.KeyboardEvent<Element>
  ) => void;
  topOffset?: number;
  leftOffset?: number;
  rightOffset?: number;
  overlayZIndex?: number;
  isOpened?: boolean;
  modalProps?: Partial<ReactModal.Props>;
  modalStyle?: Partial<typeof defaultModalStyle>;
  theme?: any;
}>;

interface PortaledState {
  pos:
    | {
        left: number;
        top: number;
      }
    | {
        right: number;
        top: number;
      }
    | null;
  isVisible: boolean;
}

const DefaultComponent = 'div';

class Portaled extends Component<PortaledProps, PortaledState> {
  // Make Portaled a component with Error Boundary, so React can recreate
  // this component if the child 'ColorPicker' throws cross-origin error.
  // see function componentDidCatch()
  static getDerivedStateFromError(): {hasError: boolean} {
      throw new Error("STUB");
  }

  static defaultProps: PortaledProps = {
    component: DefaultComponent,
    onClose: noop,
    theme
  };

  state = {
    pos: null,
    isVisible: false
  };

  unsubscribe: (() => boolean) | undefined = undefined;
  _unmounted = false;

  componentDidMount() {
      throw new Error("STUB");
  }

  componentDidUpdate(prevProps: PortaledProps) {
      throw new Error("STUB");
  }

  // ColorPicker will throw a cross-origin error when it is closed
  // when the app is within an iframe.
  // This is a known issue of react-color component:
  // see: https://github.com/casesandberg/react-color/issues/806
  componentDidCatch() {
      throw new Error("STUB");
  }

  componentWillUnmount() {
      throw new Error("STUB");
  }

  element = createRef<HTMLDivElement>();
  child = createRef<HTMLDivElement>();

  // eslint-disable-next-line complexity
  handleScroll = () => {
      throw new Error("STUB");
  };

  render(): JSX.Element {
    const {
      // relative
      component = DefaultComponent,
      overlayZIndex,
      isOpened,
      onClose,

      // Modal
      children,
      modalProps,
      modalStyle = {}
    } = this.props;

    const {isVisible, pos} = this.state;

    const newModalStyle = {
      ...defaultModalStyle,
      content: {
        ...(modalStyle.content || {})
      },
      overlay: {
        ...defaultModalStyle.overlay,
        ...(modalStyle.overlay || {}),
        // needs to be on top of existing modal
        zIndex: overlayZIndex || 9999
      }
    };

    const Comp = component;

    return (
      <RootContext.Consumer>
        {context => { throw new Error("STUB"); }}
      </RootContext.Consumer>
    );
  }
}

export default withTheme(Portaled);
