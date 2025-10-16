import { UserDashboardRepository } from "../repositories/user.dashboard.repository";
import { LeadService } from "./lead.service";
import { ProfilingService } from "./profiling.service";
import { CustomerService } from "./customer.service";
import { FieldVisitService } from "./field.visit.service";
import { CallLogsService } from "./calllogs.service";
import { AnonymousTicketService } from "./anonymous.ticket.service";
import { ProductTicketService } from "./product.ticket.service";
import { SubscriptionTicketService } from "./subscription.ticket.service";
import { ReplyService } from "./reply.service";

export class UserDashboardService {
    private userDashboardRepository: UserDashboardRepository;
    private leadService: LeadService;
    private profilingService = new ProfilingService();
    private customerService = new CustomerService();
    private fieldVisitService = new FieldVisitService();
    private callLogsService = new CallLogsService();
    private anonymousTicketService = new AnonymousTicketService();
    private productTicketService = new ProductTicketService();
    private subscriptionTicketService = new SubscriptionTicketService();
    private replyService = new ReplyService();

    constructor() {
        this.userDashboardRepository = new UserDashboardRepository();
        this.leadService = new LeadService();
        this.anonymousTicketService = new AnonymousTicketService();
        this.productTicketService = new ProductTicketService();
        this.subscriptionTicketService = new SubscriptionTicketService();
        this.callLogsService = new CallLogsService();
        this.replyService = new ReplyService();
        this.profilingService = new ProfilingService();
        this.customerService = new CustomerService();
        this.fieldVisitService = new FieldVisitService();
    }

    public async getUserDashboardData(userId: number, filter: any) {
        let params = { userId: userId, filter: filter };

        // Parallel fetching
        const [
            leadsRaw,
            profilings,
            customers,
            anonTicketsRaw,
            prodTicketsRaw,
            subTicketsRaw,
            fieldVisits,
            // ordersCount,
            // callsCount,
            // repliesCount
        ] = await Promise.all([
            await this.leadService.counts(params),
            await this.profilingService.counts(params),
            await this.customerService.counts(params),
            await this.anonymousTicketService.counts(params),
            await this.productTicketService.counts(params),
            await this.subscriptionTicketService.counts(params),
            await this.fieldVisitService.counts(params),
        ]);

        return {
            // Leads
            leads: leadsRaw,
            profilings: profilings,
            customers: customers,
            anonTickets: anonTicketsRaw,
            prodTickets: prodTicketsRaw,
            subTickets: subTicketsRaw,
            fieldVisits: fieldVisits,
            // callsCount: callsCount,
            // ordersCount: ordersCount,
            // repliesCount: repliesCount
        };
    }
}
