// Initializes the `request-logs` service on path `/request-logs`
import { ServiceAddons } from '@feathersjs/feathers';
import { Application } from '../../declarations';
import { RequestLogs } from './request-logs.class';
import createModel from '../../models/request-logs.model';
import hooks from './request-logs.hooks';

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    'request-logs': RequestLogs & ServiceAddons<any>;
  }
}

export default function (app: Application): void {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/request-logs', new RequestLogs(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('request-logs');

  service.hooks(hooks);
}
