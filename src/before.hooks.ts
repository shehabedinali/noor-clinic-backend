import { Hook, HookContext } from "@feathersjs/feathers";
import { authorizeHook, restURLEncode } from "./common.hooks";
import { iff, isProvider } from "feathers-hooks-common";

const search = require('feathers-mongodb-fuzzy-search')

export function beforeAllHook(options: any = {}) {
    return async (context: HookContext) => {
        const hooks: Hook[] = []
        hooks.push(iff(isProvider("external"), authorizeHook()))
        hooks.push(iff(isProvider("external"), restURLEncode()))
        hooks.push(iff(isProvider('external'), search()))
        return iff(true, ...hooks)(context)
    }
}

export function beforeFindHook(options: any = {}) {
    return async (context: HookContext) => {
        return context
    }
}

export function beforeGetHook(options: any = {}) {
    return async (context: HookContext) => {
        return context
    }
}

export function beforeCreateHook(options: any = {}) {
    return async (context: HookContext) => {
        return context
    }
}

export function beforePatchHook(options: any = {}) {
    return async (context: HookContext) => {
        return context
    }
}

export function beforeUpdateHook(options: any = {}) {
    return async (context: HookContext) => {
        return context
    }
}

export function beforeRemoveHook(options: any = {}) {
    return async (context: HookContext) => {
        return context
    }
}

export function beforeGetFindCompanyLimit(options: any = {}) {
    return async (context: HookContext) => {
        const {app, params} = context
        const {credential} = params
        const adminCompany =  (await app.service("companies").find({query:{name:"Noor"}})).data[0]
        if(adminCompany._id.equals(credential.user?.company?._id) && context.params?.query?.company == "all"){
            delete context.params?.query?.company
            return context
        }
        const companyId = credential.user?.company?._id ?? credential.device?.company?._id
        if(!adminCompany._id.equals(companyId) || !context.params?.query?.company){
            if(options.type === "or" && options.fields){
                const statements:any[] = []
                for(var i=0; i < options.fields.length ; i++){
                    statements.push({[options.fields[i]]: companyId})
                }
                params.query = {...params.query, $or: statements}
            }else if(options.type === "and" && options.fields){
                const statements:any[] = []
                for(var i=0; i < options.fields.length ; i++){
                    statements.push({[options.fields[i]]: companyId})
                }
                params.query = {...params.query, $and: statements}
            }else{
                params.query = {...params.query, company: companyId}
            }
        }
        return context;
    }
}

export function beforeCreateCompanyLimit(options: any = {}) {
    return async (context: HookContext) => {
        const {app, params} = context
        const {credential} = params
        const adminCompany =  (await app.service("companies").find({query:{name:"Noor"}})).data[0]
        if(!adminCompany._id.equals(credential.user?.company?._id) || !context.data.company){
            context.data.company = credential.user?.company?._id
        }
        return context;
    }
}

export function beforeCreateUserLimit(options: any = {}) {
    return async (context: HookContext) => {
        const {app, params} = context
        const {credential} = params
        context.data.user = credential.user?._id
        return context;
    }
}