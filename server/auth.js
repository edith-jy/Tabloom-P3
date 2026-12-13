import { createHash } from 'node:crypto';
import { createRemoteJWKSet, jwtVerify } from 'jose';

const domain = process.env.AUTH0_DOMAIN;
const clientId = process.env.AUTH0_CLIENT_ID;
const audience = 'https://tabloom-api';

const hostnamePattern = /^[a-z0-9.-]+$/i;
const validDomain = Boolean(domain) && hostnamePattern.test(domain);

let issuer = null;
let signingKeys = null;

export let auth0Config = null;

if (validDomain && clientId) {
  issuer = `https://${domain}/`;

  auth0Config = {
    domain,
    clientId,
    audience
  };

  const signingKeysUrl = new URL('.well-known/jwks.json', issuer);
  signingKeys = createRemoteJWKSet(signingKeysUrl);
}

export async function getTabloomUserId(request) {
  const token = request.headers
    .get('authorization')
    ?.match(/^Bearer (\S+)$/i)?.[1];

  if (!token || !signingKeys) return null;

  try {
    const { payload } = await jwtVerify(token, signingKeys, {
      issuer,
      audience,
      algorithms: ['RS256'],
      requiredClaims: ['sub', 'exp']
    });

    const tokenClient = payload.azp ?? payload.client_id;
    const subject = payload.sub;

    const hasUser =
      typeof subject === 'string' &&
      subject.length > 0 &&
      !subject.endsWith('@clients');

    if (tokenClient !== clientId || !hasUser) return null;

    return createHash('sha256')
        .update(JSON.stringify([issuer, subject]))
        .digest('hex');
  } catch {
    return null;
  }
}

export function signInRequired() {
  return Response.json(
    { error: 'Please log in to access Tabloom.' },
    {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Bearer',
        'Cache-Control': 'no-store'
      }
    }
  );
}
