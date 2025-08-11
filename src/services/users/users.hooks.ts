import { HooksObject } from '@feathersjs/feathers';
import { iff, isProvider } from "feathers-hooks-common";
import { afterPathUsers } from "./hooks/after.hooks";

export default {
  before: {
    all: [],
    find: [],
    get: [],
    create: [],
    update: [],
    patch: [],
    remove: []
  },

  after: {
    all: [],
    find: [],
    get: [],
    create: [],
    update: [],
    patch: [iff(isProvider("external"), afterPathUsers())],
    remove: []
  },

  error: {
    all: [],
    find: [],
    get: [],
    create: [],
    update: [],
    patch: [],
    remove: []
  }
};
