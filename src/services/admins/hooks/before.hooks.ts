import { HookContext } from "@feathersjs/feathers";

export function beforeFindAdmins(options: any = {}) {
    return async (context: HookContext) => {
        const { app, params } = context;
        const roles = await app.service("roles").find({ query: { tags: { $in: ["company"] } }, paginate: false });
        const credentials = await app.service("credentials").find({query: {role:{$in: roles.map((role:any) => role._id)}}, paginate: false});
        context.params.query = { ...context.params.query, credential: { $in: credentials.map((cred:any) => cred._id) } };
        return context;
    }
}
