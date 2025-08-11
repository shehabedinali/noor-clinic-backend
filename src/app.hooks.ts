// Application hooks that run for every service
// Don't remove this comment. It's needed to format import lines nicely.

import { iff, isProvider } from "feathers-hooks-common";
import { afterAllHook, afterCreateHook, afterFindHook, afterGetHook, afterPatchHook, afterRemoveHook, afterUpdateHook } from "./after.hooks";
import { beforeAllHook, beforeCreateHook, beforeFindHook, beforeGetHook, beforePatchHook, beforeRemoveHook, beforeUpdateHook } from "./before.hooks";
import { errorHandlerLog } from "./error.hooks";

export default {
  before: {
    all: [beforeAllHook()],
    find: [beforeFindHook()],
    get: [beforeGetHook()],
    create: [beforeCreateHook()],
    update: [beforeUpdateHook()],
    patch: [beforePatchHook()],
    remove: [beforeRemoveHook()]
  },

  after: {
    all: [afterAllHook()],
    find: [afterFindHook()],
    get: [afterGetHook()],
    create: [afterCreateHook()],
    update: [afterUpdateHook()],
    patch: [afterPatchHook()],
    remove: [afterRemoveHook()]
  },

  error: {
    all: [iff(isProvider("external"), errorHandlerLog())],
    find: [],
    get: [],
    create: [],
    update: [],
    patch: [],
    remove: []
  }
};
