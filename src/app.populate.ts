import { Application } from "@feathersjs/feathers";
import logger from "./logger";
import { NotFound } from "@feathersjs/errors";

export default async function (app: Application): Promise<void> {
    await populateResources(app)
    await populateRoles(app)
    await populateCompanies(app)
    await populateCredentials(app)
    await populateUsers(app)
}

async function populateResources(app: Application) {
  const publicActiveResources = [{ service: "authentication", methods: ["create"] }];
  const limitedActiveResources = [{ service: "resources", methods: ["find", "get", "patch", "update"] }];

  const allServices = Object.keys(app.services);
  const allMethods = ["find", "get", "create", "update", "patch", "remove"];

  for (const service of allServices) {
    for (const method of allMethods) {
      try {
        const existingResource = await app.service("resources").find({
          query: {
            service,
            method
          }
        });

        // If the resource already exists, skip creation
        if (existingResource.total > 0) continue;

        let status = "inactive";
        let type = "limited"; // default type

        const isPublic = publicActiveResources.some(
          (resource) => resource.service === service && resource.methods.includes(method)
        );
        const isLimited = limitedActiveResources.some(
          (resource) => resource.service === service && resource.methods.includes(method)
        );

        if (isPublic) {
          status = "active";
          type = "public";
        } else if (isLimited) {
          status = "active";
          type = "limited";
        }

        await app.service("resources").create({
          service,
          method,
          status,
          type
        });
        logger.info(`Successfully created resource: ${service}.${method}`);
      } catch (ex) {
        logger.error(`Error populating resource "${service}.${method}"`, ex);
      }
    }
  }
}

async function populateRoles(app: Application) {
  const rolesToPopulate = [
    {
      name: "Super Admin",
      code: "SUAD",
      description: "Main Administrator role",
      status: "active",
      resourceGroups: [],
      tags: ["admin"]
    },
    {
      name: "Company Admin",
      code: "COAD",
      description: "Company Super Administrator role",
      status: "active",
      resourceGroups: [],
      tags: ["company"]
    }
  ];

  for (const roleData of rolesToPopulate) {
    try {
      const existingRoles = await app.service("roles").find({query: { code: roleData.code}});
      if (existingRoles.total === 0) await app.service("roles").create(roleData);
    } catch (ex) {
      logger.error(`Error populating role "${roleData.name}"`, ex);
    }
  }
}

async function populateCompanies(app: Application) {
  const companyData = {
    name: "Noor",
    tinNumber: "00********",
    address: {
      city: "Addis Ababa",
      subcity: "Bole",
      wereda: "08",
      houseNumber: "NEW",
      phoneNumber: "+251929123898",
      email: "shehabedinali@gmail.com"
    },
    type: "main"
  };

  try {
    const existingCompanies = await app.service("companies").find({query: { name: companyData.name}});
    if (existingCompanies.total === 0) await app.service("companies").create(companyData);
  } catch (ex) {
    logger.error(`Error populating company "${companyData.name}"\n`, ex);
  }
}

async function populateCredentials(app: Application) {
  try {
    const rolesResult = await app.service("roles").find({query: { code: "SUAD"}});
    if (rolesResult.total === 0) throw new NotFound("Super Admin role (SUAD) not found.");
    const superAdminRole = rolesResult.data[0];
    
    const credentialData = {
      phone: "+251929123898",
      code: "The12345s!",
      role: superAdminRole._id
    };

    const existingCredentials = await app.service("credentials").find({query: { phone: credentialData.phone}});
    if (existingCredentials.total > 0) return;

    await app.service("credentials").create(credentialData);
    logger.info(`Successfully created credentials for Super Admin with phone number ${credentialData.phone}`);
  } catch (ex) {
    logger.error("Error populating Super Admin credentials.", ex);
  }
}

async function populateUsers(app: Application) {
  try {
    const phone = "+251929123898";
    const companyName = "Noor";
    const userEmail = "shehabedinali@gmail.com";

    const credentialResult = await app.service("credentials").find({query: { phone: phone }});
    if (credentialResult.total === 0) {
      logger.error(`Credential for phone number ${phone} not found. Cannot create user.`);
      return;
    }
    const superCredential = credentialResult.data[0];

    const companyResult = await app.service("companies").find({query: { name: companyName }});
    if (companyResult.total === 0) {
      logger.error(`Company with name ${companyName} not found. Cannot create user.`);
      return;
    }
    const superCompany = companyResult.data[0];

    const existingUsers = await app.service("users").find({query: { credential: superCredential._id }});
    const userData = {
      email: userEmail,
      credential: superCredential._id,
      company: superCompany._id
    };

    if (existingUsers.total > 0) {
      const userId = existingUsers.data[0]._id;
      await app.service("users").patch(userId, userData);
    } else {
      await app.service("users").create(userData);
    }
  } catch (ex) {
    logger.error("Error populating user.", ex);
  }
}