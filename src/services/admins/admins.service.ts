// Initializes the `admins` service on path `/admins`
import { ServiceAddons } from '@feathersjs/feathers';
import { Application } from '../../declarations';
import { Admins } from './admins.class';
import hooks from './admins.hooks';

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    'admins': Admins & ServiceAddons<any>;
  }
}

export default function (app: Application): void {
  const options = {
    paginate: app.get('paginate'),
    whitelist: ['$populate', '$filterQuery', '$all']
  };

  // Initialize our service with any options it requires
  app.use('/admins', new Admins(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('admins');

  service.hooks(hooks);
}
