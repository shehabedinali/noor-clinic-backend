import { HookContext } from '@feathersjs/feathers';
import protect from "@feathersjs/authentication-local/lib/hooks/protect";
import { sifter } from 'feathers-hooks-common'
import sift from 'sift'
import { constructGroupLimit, constructLimitQuery } from './limits.functions';


export function checkFGAL(limits:[{ma: string, mv: string[]}]): (context: HookContext)=>HookContext{
    let mas: string[] = []
    for(let i = 0; i < limits.length; i++){
        let limit = limits[i]
        mas.push(limit.ma)
    }
    return protect(...mas)
}

export function checkFGDLBefore(limits:[{ma: string, mv: string[]}], context:HookContext): HookContext{
    const newLimits = constructGroupLimit(limits)
    const newQueryLimits = constructLimitQuery(newLimits)
    context.params.unwantedQuery = newQueryLimits
    context.params.query = {...context.params.query, ...newQueryLimits}

    return context
}

export function checkFGDLAfter(limits:[{ma: string, mv: string[]}], context:HookContext): HookContext{
    let query:any[] = []
    for(let i = 0; i < limits.length; i++){
        let limit = limits[i]
        query.push({[limit.ma]: {$ne: null}})
    }
    context = sifter((c:HookContext)=>sift({$or:query}))(context) as HookContext
    if(context.result.total){
        context.result.total = context.result.data.length
    }
    return context

}