import { vendorResolvers } from "./resolvers/vendor.resolver";
import { baseTypeDefs } from "./typedefs/base.typedefs";
import { vendorTypeDefs } from "./typedefs/vendor.typdefs";
import { DashboardTypeDefs } from "./typedefs/dashboard.typedefs";
import { DashboardResolvers } from "./resolvers/dashboard.resolver";


export const typeDefs = [baseTypeDefs, vendorTypeDefs, DashboardTypeDefs];
export const resolvers = [vendorResolvers, DashboardResolvers];