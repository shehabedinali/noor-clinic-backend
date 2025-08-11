import { HooksObject } from '@feathersjs/feathers';
import { iff, isProvider } from 'feathers-hooks-common';
import { afterCreateCompany } from './hooks/after.hooks';
import { beforeCreateCompany } from './hooks/before.hooks';
import { errorCreateCompany } from './hooks/error.hooks';

export default {
  before: {
    all: [],
    find: [],
    get: [],
    create: [iff(isProvider("external"), beforeCreateCompany())],
    update: [],
    patch: [],
    remove: []
  },

  after: {
    all: [],
    find: [],
    get: [],
    create: [iff(isProvider("external"), afterCreateCompany())],
    update: [],
    patch: [],
    remove: []
  },

  error: {
    all: [],
    find: [],
    get: [],
    create: [iff(isProvider("external"), errorCreateCompany())],
    update: [],
    patch: [],
    remove: []
  }
};
