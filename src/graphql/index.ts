import Vendor from "../models/vendor";
import { vendorResolvers } from "./resolvers/vendor.resolver";
import { baseTypeDefs } from "./typedefs/base.typedefs";
import { vendorTypeDefs } from "./typedefs/vendor.typdefs";

export const typeDefs = [baseTypeDefs, vendorTypeDefs];
export const resolvers = [vendorResolvers];