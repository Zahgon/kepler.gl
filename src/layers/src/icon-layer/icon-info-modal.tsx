// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled from 'styled-components';
import {line} from 'd3-shape';
import {FormattedMessage} from '@kepler.gl/localization';

import Table from '../example-table';

const CenterFlexbox = styled.div`
  display: flex;
  align-items: center;
`;

const lineFunction = line()
  .x(d => { throw new Error("STUB"); })
  .y(d => { throw new Error("STUB"); });

const IconShape = ({mesh}) => { throw new Error("STUB"); };

const StyledIconItem = styled(CenterFlexbox)`
  padding-left: 6px;
  width: 180px;
  height: 48px;
  margin-right: 12px;

  .icon-table_item__name {
    margin-left: 12px;
  }
`;

const StyledCode = styled.code`
  color: ${props => { throw new Error("STUB"); }};
`;

const StyledTitle = styled.div`
  font-size: 20px;
  letter-spacing: 1.25px;
  margin: 18px 0 14px 0;
  color: ${props => { throw new Error("STUB"); }};
`;

const IconItem = ({icon: {id, mesh}}) => { throw new Error("STUB"); };

const ExampleTable = () => { throw new Error("STUB"); };

const IconTable = styled.div`
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
`;

const IconInfoModalFactory = (svgIcons: any[] = []) => {
    throw new Error("STUB");
};

export default IconInfoModalFactory;
