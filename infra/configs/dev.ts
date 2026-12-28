const commons = {
  env: {
    account: process.env.AWS_ACCOUNT_ID,
  },
  stage: "dev",
  domainName: process.env.CUSTOM_DOMAIN_NAME || "dev.studysurf.breindel.me",
  certificateArn: process.env.ACM_CERTIFICATE_ARN,
};

const Stateful = {
  ...commons,
  env: {
    ...commons.env,
    region: process.env.AWS_REGION,
  },
  domainName: commons.domainName,
  certificateArn: commons.certificateArn,
};

const Stateless = {
  ...commons,
  env: {
    ...commons.env,
    region: process.env.AWS_REGION,
  },
  customDomainName: commons.domainName,
  // Idle SQS pollers use ~900k requests/month; uploads stay queued until this is true.
  queueTriggersEnabled: false,
};

export default {
  commons,
  Stateful,
  Stateless,
};
