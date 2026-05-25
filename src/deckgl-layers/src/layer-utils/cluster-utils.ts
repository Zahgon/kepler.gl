// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import Supercluster from 'supercluster';
import memoize from 'lodash/memoize';
import {MemoizedFunction} from 'lodash';
import {BBox, Position} from 'geojson';

export function getGeoJSON(data, getPosition, filterData) {
    throw new Error("STUB");
}

const clusterResolver = ({clusterRadius}: {clusterRadius: number}) => { throw new Error("STUB"); };

const getClusterer = ({clusterRadius, geoJSON}: {clusterRadius: number; geoJSON}) =>
  { throw new Error("STUB"); };

export default class ClusterBuilder {
  clusterer: (({clusterRadius, geoJSON}: {clusterRadius: number; geoJSON}) => Supercluster) &
    MemoizedFunction;

  constructor() {
    this.clusterer = memoize(getClusterer, clusterResolver);
  }

  clustersAtZoom({
    bbox,
    clusterRadius,
    geoJSON,
    zoom
  }: {
    bbox: BBox;
    clusterRadius: number;
    geoJSON;
    zoom: number;
  }): {
    points: any;
    position: Position;
    index: number;
  }[] {
      throw new Error("STUB");
  }

  clearClustererCache() {
      throw new Error("STUB");
  }
}
