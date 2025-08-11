import { Hook, HookContext } from "@feathersjs/feathers";
import { iff, isProvider } from "feathers-hooks-common";
import { checkAfterRestriction } from "./common.hooks";

export function afterAllHook(options: any = {}) {
    return async (context: HookContext) => {
        const hooks: Hook[] = []
        hooks.push(iff(isProvider("external"), checkAfterRestriction()))
        return iff(true, ...hooks)(context)
    }
}

export function afterFindHook(options: any = {}) {
    return async (context: HookContext) => {
        const hooks: Hook[] = []
        hooks.push(iff(isProvider("external")))
        return iff(true, ...hooks)(context)
    }
}


export function afterGetHook(options: any = {}) {
    return async (context: HookContext) => {
        const hooks: Hook[] = []
        return iff(true, ...hooks)(context)
    }
}

export function afterPatchHook(options: any = {}) {
    return async (context: HookContext) => {
        return context
    }
}

export function afterCreateHook(options: any = {}) {
    return async (context: HookContext) => {
        return context
    }
}

export function afterUpdateHook(options: any = {}) {
    return async (context: HookContext) => {
        return context
    }
}

export function afterRemoveHook(options: any = {}) {
    return async (context: HookContext) => {
        return context
    }
}