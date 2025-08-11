import hashPassword from "@feathersjs/authentication-local/lib/hooks/hash-password";
import protect from "@feathersjs/authentication-local/lib/hooks/protect";
import { afterCreateCredentials } from "./hooks/after.hooks";

export default {
  before: {
    all: [],
    find: [],
    get: [],
    create: [hashPassword('code')],
    update: [],
    patch: [hashPassword('code')],
    remove: []
  },

  after: {
    all: [protect("code")],
    find: [],
    get: [],
    create: [afterCreateCredentials()],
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
