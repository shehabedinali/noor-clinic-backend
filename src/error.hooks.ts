import { HookContext } from "@feathersjs/feathers";

export function errorHandlerLog(options: any = {}) {
    return async (context:HookContext) => {
        const {data, params,app} = context     
        let error = context.error
        let credential = params.credential ? params.credential : null

        let log = {
            incomingData:data,
            incomingRequest:JSON.stringify(data),
            credential: credential,
            status: "failed",
            response:error.code,
            service:context.path,
            errorDetail:error,
            requestedBy: credential?.role?.code ? credential?.role.code : null,
            context:context
        }
        await app.service("request-logs").create(log)
        return context; 
    }
}