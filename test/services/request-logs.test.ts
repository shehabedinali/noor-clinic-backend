import assert from 'assert';
import app from '../../src/app';

describe('\'request-logs\' service', () => {
  it('registered the service', () => {
    const service = app.service('request-logs');

    assert.ok(service, 'Registered the service');
  });
});
