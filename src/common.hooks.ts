import { authenticate } from "@feathersjs/authentication/lib/hooks";
import { NotFound } from "@feathersjs/errors";
import { HookContext, Hook } from "@feathersjs/feathers";
import { iff } from "feathers-hooks-common";
import { checkFGAL, checkFGDLAfter, checkFGDLBefore } from "./shared/functions/auth.functions";

export function authorizeHook(options: any = {}) {
    return async (context: HookContext) => {
        if (context.path === "resources") return context;
        const resources = await context.app.service("resources").find({ query: { service: context.path, method: context.method } })
        if (resources.total === 0) throw new NotFound("Resource not found")
        const resource = resources.data[0]
        if (resource.status === "inactive") throw new NotFound("Resource not found")
        if (resource.status === "deprecated") throw new NotFound("Resource deprecated")

        context.params.resourceData = resource
        if (resource.type !== "public") {
            context.params.headers = { ...context.params.headers, ...{ isAuth: true } }
            context = await authenticate("jwt")(context)
            return context
        } else {
            if (context.path === "authentication") context.params.headers = { ...context.params.headers, ...{ isAuth: true } }
            return context
        }

    }
}


export function checkBeforeRestriction(options: any = {}) {
    return async (context: HookContext) => {
        const hooks: Hook[] = []
        const resource = context.params.resourceData
        if (resource.type === "limited") {
            const resourceGroups = context.params.credential?.resourceGroups
            if (resourceGroups) {
                for (var i = 0; i < resourceGroups.length; i++) {
                    const restrictions = resourceGroups[i].restrictions
                    for (var j = 0; j < restrictions.length; j++) {
                        const restriction = restrictions[j]
                        if (["find", "get"].includes(resource.method) && restriction.type === "DL") {
                            hooks.push(() => checkFGDLBefore(restriction.limits, context))
                        }
                    }
                }
            }
        }
        return iff(true, ...hooks)(context)
    }
}

export function checkAfterRestriction(options: any = {}) {
    return async (context: HookContext) => {
        const hooks: Hook[] = []
        const resourceGroups = context.params.credential?.resourceGroups
        const resource = context.params.resourceData
        if (resourceGroups) {
            for (var i = 0; i < resourceGroups.length; i++) {
                const restrictions = resourceGroups[i].restrictions
                for (var j = 0; j < restrictions.length; j++) {
                    const restriction = restrictions[j]
                    if (["find", "get"].includes(resource.method)) {
                        if (restriction.type === "DL") {
                            hooks.push(() => checkFGDLAfter(restriction.limits, context))
                        } else if (restriction.type === "AL") {
                            hooks.push(() => checkFGAL(restriction.limits)(context))
                        }
                    }
                }
            }
        }
        return iff(true, ...hooks)(context)
    }
}

export default function filterUsersByRoleCode(roleCode: string) {
  return async (context: HookContext) => {
    const { app, params } = context;
    params.query = params.query || {};

    const role = await app.service('roles').find({query: { code: roleCode }});
    if (role.total === 0) throw new NotFound("Role Not Found");
    const roleId = role.data[0]._id;
    const credentials = await app.service('credentials').find({query: { role: roleId}, paginate: false});
    const credentialIds = credentials.map((credential:any) => credential._id);
    
    params.query.credential = { $in: credentialIds };
    params.query.$populate = { path: 'credential', populate: { path: 'role' }};
    return context;
  };
}

export function restURLEncode() {
    return async (context: HookContext) => {
        if (context.params.provider === "rest") {
            context.params.query = JSON.parse(JSON.stringify(context.params.query).replace(":\"null\"", ":null"))
        }
        return context
    }
}