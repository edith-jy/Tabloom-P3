
import { auth0Config } from '../server/auth.js';

export async function GET() {
  return Response.json(auth0Config, {
    status: auth0Config ? 200 : 503,
    headers: {
      'Cache-Control': 'no-store'
    }
  });
}
