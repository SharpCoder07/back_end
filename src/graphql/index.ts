import Vendor from "../models/vendor";
import { vendorResolvers } from "./resolvers/vendor.resolver";
import { vendorTypeDefs } from "./typedefs/vendor.typdefs";

export const typeDefs = [vendorTypeDefs];
export const resolvers = [vendorResolvers];