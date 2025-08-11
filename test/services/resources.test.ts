import assert from 'assert';
import app from '../../src/app';

describe('\'resources\' service', () => {
  it('registered the service', () => {
    const service = app.service('resources');

    assert.ok(service, 'Registered the service');
  });
});
