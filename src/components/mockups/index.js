import TicketingMock from "./TicketingMock";
import HrmsMock from "./HrmsMock";
import InventoryMock from "./InventoryMock";
import ProjectMock from "./ProjectMock";

export { BrowserFrame } from "./MockShell";

/** Interface preview component for each software product slug. */
export const productMocks = {
  ticketing: TicketingMock,
  hrms: HrmsMock,
  inventory: InventoryMock,
  "project-management": ProjectMock,
};

export const productUrls = {
  ticketing: "servicedesk / tickets",
  hrms: "hrms / attendance",
  inventory: "inventory / stock",
  "project-management": "projects / timeline",
};
