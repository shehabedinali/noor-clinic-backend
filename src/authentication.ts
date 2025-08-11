import { Params, Query, ServiceAddons } from '@feathersjs/feathers';
import { AuthenticationRequest, AuthenticationResult, AuthenticationService, JWTStrategy } from '@feathersjs/authentication';
import { LocalStrategy } from '@feathersjs/authentication-local';
import { expressOauth } from '@feathersjs/authentication-oauth';

import { Application } from './declarations';
import { Forbidden, NotAuthenticated } from '@feathersjs/errors';
import { Secret, SignOptions } from 'jsonwebtoken';

declare module './declarations' {
  interface ServiceTypes {
    'authentication': AuthenticationService & ServiceAddons<any>;
  }
}
class NoorLocalStrategy extends LocalStrategy {
  async getEntity(entity: any, params: Params): Promise<any> {
    const entityService = this.app?.service(this.authentication?.configuration["returnUserEntityService"])
    const response = await entityService.find({ query: { credential: entity._id } })
    let [data] = Array.isArray(response) ? response : response.data
    return { ...entity, user: data }
  }

  async authenticate(data: AuthenticationRequest, params: Params): Promise<{ [x: number]: any; authentication: { strategy: string; }; }> {
    return super.authenticate(data, params)
  }
}

class NoorJWTStrategy extends JWTStrategy {
  async getEntity(id: string, params: Params): Promise<any> {
    const userEntityService = this.app?.service(this.authentication?.configuration["returnUserEntityService"])
    const deviceEntityService = this.app?.service(this.authentication?.configuration["returnDeviceEntityService"])
    const credential = await this.entityService.get(id, { query: { $populate: [{ path: 'role', select: ['code', 'status', 'resourceGroups'], populate: [{ path: "resourceGroups", select: ["code"] }] }] } })
    const [user] = (await userEntityService.find({ query: { credential: id, $populate: ['company'] } })).data
    const [device] = (await deviceEntityService.find({ query: { credential: id, $populate: ['company'] } })).data
    if (!credential) {
      throw new NotAuthenticated("Wrong JWT")
    }
    let response = { ...credential }
    if (user) response.user = user
    if (device) response.device = device
    return response
  }

  async authenticate(authentication: AuthenticationRequest, params: Params): Promise<{ accessToken: any; authentication: { strategy: string; accessToken: any; payload: any } }> {
    if (params.headers?.isAuth) {
      if (params.resourceData?.ignoreExpiration) {
        params.jwt = {
          ignoreExpiration: true
        }
      }
      const authResponse = await super.authenticate(authentication, params)
      const credential = (authResponse as any)[this.configuration.entity]
      const superAdmin = (await this.app?.service('roles').find({ query: { code: 'SUAD' } })).data[0]
      const resourceData = params.resourceData
      if (resourceData.type === "limited" && !credential.role?._id.equals(superAdmin._id)) {
        if (!credential.role) {
          throw new Forbidden("Role not assigned")
        }
        const resourceGroups = await this.app?.service("resource-groups").find({ query: { _id: { $in: credential.role.resourceGroups }, resources: { $in: resourceData._id }, $populate: [{ path: 'restrictions', select: ['type', 'limits'] }] } })
        if (resourceGroups.total == 0) {
          throw new Forbidden("Service not allowed")
        }
        (authResponse as any)[this.configuration.entity] = { ...(authResponse as any)[this.configuration.entity], resourceGroups: resourceGroups.data }
      }
      return authResponse
    } else {
      return { accessToken: null, authentication: { strategy: "", accessToken: null, payload: {} } }
    }
  }

}

export class NoorAuthenticationService extends AuthenticationService {
  constructor(app: Application) {
    super(app);
  }

  getPayload(_authResult: AuthenticationResult, params: Params): Promise<any> {
    return Promise.resolve({ _authResult })
  }

  createAccessToken(payload: string | Buffer | object | any, optsOverride?: SignOptions, secretOverride?: Secret): Promise<string> {
    if (payload?._authResult?.credential?.expiresIn) {
      optsOverride = { ...optsOverride, expiresIn: payload._authResult.credential.expiresIn }
    }
    const payloadOverride = payload
    delete payloadOverride._authResult
    return Promise.resolve(super.createAccessToken(payloadOverride, optsOverride, secretOverride));
  }

}

export default function (app: Application): void {
  const authentication = new NoorAuthenticationService(app);

  authentication.register('jwt', new NoorJWTStrategy());
  authentication.register('local', new NoorLocalStrategy());

  app.use('/authentication', authentication);
  app.configure(expressOauth());
}
