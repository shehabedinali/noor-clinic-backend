import { HookContext } from "@feathersjs/feathers";

export function afterCreateCompany(options: any = {}) {
    return async (context: HookContext) => {
        const {app, data, result} = context
        const admin = data.admin
        await app.service("users").patch(admin._id, {company:result._id})
        return context;
    }
}
