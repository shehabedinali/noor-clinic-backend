import { Application } from '../declarations';
import credentials from './credentials/credentials.service';
import users from './users/users.service';
import resources from './resources/resources.service';
import resourceGroups from './resource-groups/resource-groups.service';
import roles from './roles/roles.service';
import companies from './companies/companies.service';
import admins from './admins/admins.service';
import requestLogs from './request-logs/request-logs.service';
// Don't remove this comment. It's needed to format import lines nicely.

export default function (app: Application): void {
  app.configure(credentials);
  app.configure(users);
  app.configure(resources);
  app.configure(resourceGroups);
  app.configure(roles);
  app.configure(companies);
  app.configure(admins);
  app.configure(requestLogs);
}
