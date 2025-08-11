import assert from 'assert';
import app from '../../src/app';

describe('\'resource-groups\' service', () => {
  it('registered the service', () => {
    const service = app.service('resource-groups');

    assert.ok(service, 'Registered the service');
  });
});
