import { HookContext } from "@feathersjs/feathers";

export function afterPathUsers(options: any = {}) {
    return async (context: HookContext) => {
        const user = context.result
        const {app} = context
        if(( user.firstName && user.firstName !== "") && (user.lastName && user.lastName !== "") && user.status == "incomplete"){
            await app.service("users").patch(user._id, {status: "active"})
            context.result = {...context.result, status: "active"}
        }
        return context;
    }
}