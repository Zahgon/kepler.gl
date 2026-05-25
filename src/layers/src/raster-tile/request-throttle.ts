// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {getApplicationConfig} from '@kepler.gl/utils';

interface RequestQueue {
  activeRequests: number;
  queue: Array<() => Promise<any>>;
}

class RequestThrottle {
  private serverQueues: Record<string, RequestQueue>;
  private maxConcurrentRequests: number;

  constructor() {
    this.serverQueues = {};
    this.maxConcurrentRequests = getApplicationConfig().rasterServerMaxPerServerRequests;
  }

  private getServerQueue(serverKey: string): RequestQueue {
      throw new Error("STUB");
  }

  getDebugInfo(): string {
      throw new Error("STUB");
  }

  async throttleRequest<T>(
    serverKey: string,
    requestFunction: () => Promise<T>,
    maxConcurrentRequestsOverride?: number
  ): Promise<T> {
      throw new Error("STUB");
  }
}

// Create a singleton instance
let requestThrottle: RequestThrottle | null = null;

export function getRequestThrottle(): RequestThrottle {
  if (!requestThrottle) requestThrottle = new RequestThrottle();
  return requestThrottle;
}
