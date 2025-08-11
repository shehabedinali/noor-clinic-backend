import { GeneralError } from "@feathersjs/errors";
import { HookContext } from "@feathersjs/feathers";
import { generatePassword } from "../../../shared/functions/common.functions";

export function errorCreateCompany(options: any = {}) {
    return async (context: HookContext) => {
        const {app, data} = context
        if(data.admin._id){
            const admin = data.admin
            await app.service("users").remove(admin._id)
            await app.service("credentials").remove(admin.credential._id)
        }
        return context;
    }
}
