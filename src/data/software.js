import {
  Ticket, ListChecks, UserCheck, Workflow, MessagesSquare, BarChart3,
  Users, CalendarCheck, CalendarDays, Wallet, UserPlus, Network,
  Package, ShoppingCart, Receipt, PackageCheck, Truck, ScanLine,
  FolderKanban, ListTodo, GanttChart, Activity, Headset, Boxes,
} from "lucide-react";

/**
 * Software products. Feature lists only include capabilities confirmed by
 * the company — do not add features here without confirmation.
 */
export const softwareProducts = [
  {
    slug: "ticketing",
    label: "Ticketing & Service Management",
    name: "Ticketing & Service Management",
    shortName: "Ticketing",
    icon: Headset,
    tagline: "Every request tracked from first report to final fix.",
    summary:
      "Capture every request in one place, assign it to the right person and follow it through to resolution.",
    problem:
      "Requests arrive by phone, email and chat, get passed between people, and nobody can say for certain what is still open.",
    painPoints: [
      "Issues reported over calls, emails and messages with no single record",
      "No clear owner, so problems wait — or get handled twice",
      "Managers can't see what is open, stuck or keeps repeating",
      "People keep chasing for updates on the same request",
    ],
    features: [
      { icon: Ticket, title: "Ticket creation & management", text: "Log every request in one place, with the details, category and priority your team needs to act on it." },
      { icon: ListChecks, title: "Issue tracking", text: "Follow each issue's status and history so nothing quietly drops off the list." },
      { icon: UserCheck, title: "Task assignment", text: "Send tickets to the right person or team and make ownership clear from the start." },
      { icon: Workflow, title: "Workflow management", text: "Define the steps a ticket moves through, so every request follows a consistent process." },
      { icon: MessagesSquare, title: "Team collaboration", text: "Keep notes and updates on the ticket itself instead of scattered across chats." },
      { icon: BarChart3, title: "Reports & analytics", text: "See request volumes, open work and recurring problems to plan resources and fix root causes." },
    ],
    benefits: [
      { title: "One record for every request", text: "No more searching inboxes and call logs to find what was reported." },
      { title: "Clear accountability", text: "Everyone knows who owns each ticket and what happens next." },
      { title: "Visibility for managers", text: "Spot backlogs and repeat issues before they become bigger problems." },
    ],
    useCases: [
      { title: "Internal IT helpdesk", text: "Staff report IT problems in one place and your team works through them in order." },
      { title: "Customer & after-sales support", text: "Track customer complaints and service requests until they are closed." },
      { title: "Facilities & maintenance", text: "Manage repair and maintenance requests across rooms, floors or sites." },
    ],
  },
  {
    slug: "hrms",
    label: "HRMS",
    name: "HRMS — Human Resource Management",
    shortName: "HRMS",
    icon: Users,
    tagline: "Your people and payroll, organised in one system.",
    summary:
      "Manage employee records, attendance, leave, payroll and hiring from one organised system instead of registers and spreadsheets.",
    problem:
      "HR work lives in spreadsheets, paper registers and email threads — so attendance, leave and payroll take days to reconcile every month.",
    painPoints: [
      "Employee details spread across files, folders and spreadsheets",
      "Attendance and leave tracked by hand and disputed at month-end",
      "Payroll prepared manually, with errors and rework",
      "Hiring handled over email with no clear view of candidates",
    ],
    features: [
      { icon: Users, title: "Employee management", text: "Keep every employee's details and records in one secure, organised place." },
      { icon: CalendarCheck, title: "Attendance management", text: "Record and review attendance so month-end totals are ready, not reconstructed." },
      { icon: CalendarDays, title: "Leave management", text: "Handle leave requests and approvals, with balances everyone can see." },
      { icon: Wallet, title: "Payroll management", text: "Prepare payroll from the attendance and leave data already in the system." },
      { icon: UserPlus, title: "Recruitment management", text: "Track open roles and candidates in one place as they move through hiring." },
      { icon: Network, title: "Department & role management", text: "Organise your company structure with departments and roles that reflect how you work." },
    ],
    benefits: [
      { title: "Less manual HR work", text: "Spend less time compiling registers and more time on your people." },
      { title: "Fewer payroll errors", text: "Payroll draws on the same attendance and leave records everyone sees." },
      { title: "Transparency for employees", text: "Clear leave balances and records mean fewer back-and-forth questions." },
    ],
    useCases: [
      { title: "Growing teams", text: "Replace spreadsheets before they become unmanageable as headcount grows." },
      { title: "Multi-department organisations", text: "Keep structure, roles and reporting lines clear across departments." },
      { title: "Shift and attendance-heavy workplaces", text: "Simplify attendance and leave where accuracy directly affects pay." },
    ],
  },
  {
    slug: "inventory",
    label: "Inventory Management System",
    name: "Inventory Management System",
    shortName: "Inventory",
    icon: Boxes,
    tagline: "Know what you have, where it is and what to reorder.",
    summary:
      "Manage products, stock, purchasing, sales and suppliers together — so your stock records match what is actually on the shelf.",
    problem:
      "Stock counts don't match reality, purchase and sales records sit in different places, and reorders happen too late — or too often.",
    painPoints: [
      "Stock figures that never quite match the physical count",
      "Purchase orders, sales orders and deliveries tracked separately",
      "Running out of fast-moving items — or overstocking slow ones",
      "No reliable record of suppliers and what was received",
    ],
    features: [
      { icon: Package, title: "Product & stock management", text: "Maintain a clear product list with current stock levels you can rely on." },
      { icon: ShoppingCart, title: "Purchase orders", text: "Raise and track purchase orders so you know what is ordered and what is pending." },
      { icon: Receipt, title: "Sales orders", text: "Record sales orders and see how they affect available stock." },
      { icon: PackageCheck, title: "Goods receipts", text: "Record deliveries against purchase orders so received stock is accounted for." },
      { icon: Truck, title: "Supplier management", text: "Keep supplier details and purchase history together in one place." },
      { icon: ScanLine, title: "Inventory tracking", text: "Follow stock movement in and out, so you always know where items went." },
      { icon: BarChart3, title: "Reports & analytics", text: "Understand stock levels, movement and purchasing to make better buying decisions." },
    ],
    benefits: [
      { title: "Accurate stock records", text: "Purchases, receipts and sales all update the same stock picture." },
      { title: "Better purchasing decisions", text: "Reorder based on real movement instead of guesswork." },
      { title: "Less money tied up in stock", text: "See what is moving and what is sitting idle on your shelves." },
    ],
    useCases: [
      { title: "Retail & distribution", text: "Keep shelf and warehouse stock in line with purchases and sales." },
      { title: "Manufacturing stores", text: "Track raw materials, components and finished goods." },
      { title: "Healthcare & institutional supplies", text: "Know what consumables are available and when to reorder." },
    ],
  },
  {
    slug: "project-management",
    label: "Project Management System",
    name: "Project Management System",
    shortName: "Projects",
    icon: FolderKanban,
    tagline: "Plan the work, share the work, and deliver it on time.",
    summary:
      "Plan projects, assign tasks, set timelines and track progress — so everyone knows what to do next and managers can see where things stand.",
    problem:
      "Projects are tracked in chats and spreadsheets, deadlines slip without warning, and nobody has a clear view of overall progress.",
    painPoints: [
      "Tasks agreed in meetings and chats, then forgotten",
      "Deadlines slip and nobody notices until it's too late",
      "No single view of progress across multiple projects",
      "Status meetings needed just to find out where things stand",
    ],
    features: [
      { icon: FolderKanban, title: "Project creation & management", text: "Set up each project with its scope, team and goals in one place." },
      { icon: ListTodo, title: "Task management", text: "Break work into tasks, assign owners and set due dates." },
      { icon: MessagesSquare, title: "Team collaboration", text: "Discuss work alongside the tasks it relates to, so context isn't lost." },
      { icon: GanttChart, title: "Project timelines", text: "Plan phases and deadlines on a timeline everyone can follow." },
      { icon: Activity, title: "Progress tracking", text: "See what is done, in progress and overdue at a glance." },
      { icon: BarChart3, title: "Reports & analytics", text: "Review workload and delivery across projects to plan better." },
    ],
    benefits: [
      { title: "Clear ownership", text: "Every task has an owner and a date — no more assumptions." },
      { title: "Fewer surprises", text: "Spot delays early while there is still time to act." },
      { title: "Shorter status meetings", text: "Progress is visible without chasing people for updates." },
    ],
    useCases: [
      { title: "Client delivery teams", text: "Plan and track client work from kick-off to handover." },
      { title: "Internal initiatives", text: "Coordinate office moves, rollouts and improvement projects." },
      { title: "Cross-department work", text: "Keep multiple teams aligned on shared deadlines." },
    ],
  },
];

export const getSoftware = (slug) => softwareProducts.find((p) => p.slug === slug);
