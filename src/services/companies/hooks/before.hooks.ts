import {  NotFound } from "@feathersjs/errors";
import { HookContext } from "@feathersjs/feathers";

export function beforeCreateCompany(options: any = {}) {
    return async (context: HookContext) => {
        const {app, data} = context
        const companyAdminRole = (await app.service("roles").find({query: {code:"COAD"}}))?.data[0]
        if(companyAdminRole){
            const admin = await app.service("admins").create({...data.admin, code: data.password , role: companyAdminRole._id})
            context.data.admin= admin
        }else{
            throw new NotFound("Admin Role not found")
        }
        return context;
    }
}
