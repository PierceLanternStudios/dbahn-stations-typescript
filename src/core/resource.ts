// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import type { DbahnStationsDemo } from '../client';

export abstract class APIResource {
  protected _client: DbahnStationsDemo;

  constructor(client: DbahnStationsDemo) {
    this._client = client;
  }
}
