import { where } from "sequelize";
import { Model } from "sequelize-typescript";
import { vendorFilterFields } from "./enum.data";

interface Fitlers {
    [key: string]: any;
}
interface RelationModels {
    [key: string]: typeof Model;
}
interface QueryBuilderOptions {
    limit?: number;
    offset?: number;
    search?: string;
    filters?: Fitlers;
    attributes?: string[];
    where?: any;
    order?: any[];
    relationModels?: RelationModels;
}

export function build(limit = 20, offset = 0, search = '', filters: any = {}, attributes: any = [], order = [["id", "DESC"]], relationModels: Record<string, typeof Model> = {}) {
    const whereClause: any = {};
    if(search && typeof search !== 'undefined') {
    }
    if(filters && typeof filters !== 'undefined') {
        console.log("Filters provided:", filters);
        Object.keys(filters).forEach(key => {
            console.log("Processing filter key:", key);
                whereClause[key] = filters[key];
        });
    }
}

// export class QueryBuilder {
//     private filters: Fitlers;
//     private relationModels: RelationModels;
//     private attributes: string[];
//     private offset: number;
//     private limit: number;
//     private order: any[];

//     constructor(options: QueryBuilderOptions = {}) {
//         this.filters = options.filters || {};
//         this.relationModels = options.relationModels || {};
//         this.attributes = options.attributes || [];
//         this.offset = options.offset || 0;
//         this.limit = options.limit || 10;
//         this.order = options.order || [["id", "DESC"]];
//     }



// }