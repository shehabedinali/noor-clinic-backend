import { HookContext } from "@feathersjs/feathers";

export function afterCreateCredentials(options: any = {}) {
    return async (context: HookContext) => {
        const { data, app, result } = context
        try {
            let userData = {
                email: data.email ? data.email : undefined,
                firstName: data.firstName ? data.firstName : undefined,
                lastName: data.lastName ? data.lastName : undefined,
                status: "incomplete",
                company: data.company,
                credential: result._id,
                photo: data.photo ?? undefined
            }
            if(data.status) userData.status = data.status
            const user = await app.service("users").create(userData)
            context.dispatch = { ...result, user }
            context.result = { ...result, user }
        } catch (ex) {
            await app.service("credentials").remove(result._id)
            throw ex
        }

        return context;
    }

}