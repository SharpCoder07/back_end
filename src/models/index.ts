import User from "../models/user";
import Country from "../models/country";
import State from "../models/state";
import City from "../models/city";
import SystemLogs from "../models/system.logs";
import Role from "../models/role";
import CallLogs from "../models/call.logs";
import Group from "../models/group";
import CheckList from "../models/checklist";
import Plan from "../models/plan";
import PlanCheckList from "../models/plan.checklist";
import Subscription from "../models/subscription";
import Company from "../models/company";
import BillingAddress from "../models/billing.address";
import ShippingAddress from "../models/shipping.address";
import Category from "../models/category";
import Product from "../models/product";
import Customer from "../models/customer";
import { Task } from "../models/task";
import TaskUser from "../models/task.user";
import Employee from "../models/employee";
import Department from "../models/department";
import Designation from "../models/designation";
import { Lead } from "../models/lead";
import { Module } from "../models/module";
import { Profiling } from "../models/profiling";
import { Configurations } from "../models/configurations";
import Permission from "../models/permission";
import { SubscriptionTicket } from "../models/subscription.ticket";
import CustomerProduct from "../models/customer.product";
import { ProductTicket } from "../models/product.ticket";
import Reply from "../models/reply";
import { RoleModulePermission } from "../models/role.module.permission";
import { UserModulePermission } from "../models/user.module.permission";
import { UserRole } from "../models/user.role";
import Feedback from "../models/feedback";
import FeedbackLink from "../models/feedback.link";
import Gatepass from "../models/gatepass";
import { AnonymousTicket } from "./anonymous.ticket";
import PasswordReset from "./password.reset";
import Notification from "./notification";
import FieldVisit from "./field.visit";
import { LeadProduct } from "./lead.product";
import TechVisit from "./tech.visit";
import Vendor from "./vendor";
import VisitExpense from "./visit.expense";
import Profile from "./profile";
import CustomerCategory from "./custom.category";
import { Tags } from "./tags";
import { EntityTags } from "./entity.tag";
import IndustryType from "./industry.type";
import CompanyType from "./company.type";
import Source from "./source";


const Models = {
    User, Country, State, City, SystemLogs, Role, CallLogs, Group, CheckList, Plan, PlanCheckList, Subscription, Company, Employee, BillingAddress, ShippingAddress, Category, Product, Customer, Task, TaskUser, Department, Designation, Lead, Module, Profiling, Configurations, Permission, SubscriptionTicket, CustomerProduct, ProductTicket, Reply, RoleModulePermission, UserModulePermission, UserRole, Feedback, FeedbackLink, Gatepass, AnonymousTicket, PasswordReset, Notification, FieldVisit, LeadProduct, TechVisit, Vendor, VisitExpense, Profile, CustomerCategory, Tags, EntityTags, IndustryType , CompanyType , Source
}

export default Models;