
export function groupLimits(array:any[]):any{
    return array.reduce((group:any, limit:any)=>{
        const currentMA = limit.ma.split(".")[0]
        const nextMA = limit.ma.replace(currentMA+".", "")
        group[currentMA] = group[currentMA]?group[currentMA].concat({mv:limit.mv,ma:nextMA}):[{mv:limit.mv,ma:nextMA}]
        return group
    }, {})
}

export function constructGroupLimit(limits:any){
    const initGroup = groupLimits(limits)
    if(initGroup.ma){
        return initGroup
    }else{
        let newGroup = {}
        Object.keys(initGroup).map((groupId:string)=>{
            const group = initGroup[groupId]
            if(group[0].ma.split(".").length>1){
                newGroup = {...newGroup, [groupId]: constructGroupLimit(group)}
            }else{
                newGroup = {...newGroup, [groupId]: group}
            }
        })
        return newGroup
    }
}


export function constructyLimitArrayFromObject(limitObject:any){

    if(!Array.isArray(limitObject)){
        let newLimitObject:any[] = []
        Object.keys(limitObject).map((groupId:string)=>{
            const group = limitObject[groupId]
            newLimitObject.push(groupId, ...constructyLimitArrayFromObject(group)) 
        })
        return newLimitObject
        
    }else{
        return [limitObject]
    }

}

export function constructLimitQueryArray(limitObject:any, queryArraySent:any[]=[]){
    return constructyLimitArrayFromObject(limitObject).reverse()
}

export function constructLimitQuery(limitObject:any){
    let queryArray:any[] = constructLimitQueryArray(limitObject)
    let query:any = {$populate:[]}
    let nextPopulate = false 
    let nextPopulateQuery = {}
    for(let i=0; i<(queryArray.length); i++){
        const currentQuery = queryArray[i]
        if(Array.isArray(currentQuery)){
            let newQuery = {}
            for(let j=0; j<currentQuery.length; j++){
                const currentQueryArray = currentQuery[j]
                if(currentQueryArray.ma !== queryArray[i+1]){
                    nextPopulate = true
                }else{
                    nextPopulate = false
                }
                newQuery = {...newQuery, [currentQueryArray.ma]:{$in: currentQueryArray.mv}}
            }
            if(nextPopulate){
                nextPopulateQuery = {match: newQuery}
            }else{
                query = {...query, ...newQuery}
            }
        }else{

            let newQuery:any = {}
            if(nextPopulate){
                newQuery = {path:currentQuery, ...nextPopulateQuery}
            }
            if(currentQuery !== queryArray[i+1]  && typeof queryArray[i+1] === "string"){
                if(nextPopulate){
                    nextPopulateQuery = {populate:newQuery}
                }else{
                    nextPopulateQuery = {populate:{path:currentQuery}}
                }
                nextPopulate = true
            }else{
                if(newQuery.path){
                    query.$populate.push(newQuery)
                }
                nextPopulate = false
            }
            
        }

    }
    return query
}