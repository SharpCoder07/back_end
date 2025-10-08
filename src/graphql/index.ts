import { vendorResolvers } from "./resolvers/vendor.resolver";
import { baseTypeDefs } from "./typedefs/base.typedefs";
import { vendorTypeDefs } from "./typedefs/vendor.typdefs";
import { DashboardTypeDefs } from "./typedefs/dashboard.typedefs";
import { DashboardResolvers } from "./resolvers/dashboard.resolver";
import { UserDashboardResolvers } from "./resolvers/user.dashboard.resolver";
import { UserDashboardTypeDefs } from "./typedefs/user.dashboard.typedefs";


export const typeDefs = [baseTypeDefs, vendorTypeDefs, DashboardTypeDefs, UserDashboardTypeDefs];
export const resolvers = [vendorResolvers, DashboardResolvers, UserDashboardResolvers];