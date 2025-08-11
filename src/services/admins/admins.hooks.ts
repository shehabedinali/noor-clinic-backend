import { beforeFindAdmins } from './hooks/before.hooks';
import protect from "@feathersjs/authentication-local/lib/hooks/protect";
import { iff, isProvider } from 'feathers-hooks-common';
import { beforeCreateCompanyLimit, beforeGetFindCompanyLimit } from '../../before.hooks';

export default {
  before: {
    all: [],
    find: [iff(isProvider("external"), beforeGetFindCompanyLimit()), beforeFindAdmins()],
    get: [iff(isProvider("external"), beforeGetFindCompanyLimit())],
    create: [iff(isProvider("external"), beforeCreateCompanyLimit())],
    update: [],
    patch: [],
    remove: []
  },

  after: {
    all: [protect("credential.code")],
    find: [],
    get: [],
    create: [],
    update: [],
    patch: [],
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
