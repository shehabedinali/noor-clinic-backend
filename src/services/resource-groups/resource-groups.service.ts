// Initializes the `resource-groups` service on path `/resource-groups`
import { ServiceAddons } from '@feathersjs/feathers';
import { Application } from '../../declarations';
import { ResourceGroups } from './resource-groups.class';
import createModel from '../../models/resource-groups.model';
import hooks from './resource-groups.hooks';

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    'resource-groups': ResourceGroups & ServiceAddons<any>;
  }
}

export default function (app: Application): void {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/resource-groups', new ResourceGroups(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('resource-groups');

  service.hooks(hooks);
}
