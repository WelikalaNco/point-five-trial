import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const cookieName = 'point_five_trial';
const cookieLifetime = 60 * 60 * 8;
const localSecret = randomBytes(32);
const defaultEmail = 'demo@pointfive.example';
const defaultPassword = 'PointFive2027!';

function matches(left, right) {
  const hash = (value) => createHash('sha256').update(value).digest();
  return timingSafeEqual(hash(left), hash(right));
}

function signature(value, secret) {
  return createHmac('sha256', secret).update(value).digest('base64url');
}

function hasSession(request, secret) {
  const value = (request.headers.get('cookie') || '').split(/;\s*/)
    .find((entry) => entry.startsWith(`${cookieName}=`))?.slice(cookieName.length + 1);
  const [expires, nonce, token] = value?.split('.') || [];
  return /^\d+$/.test(expires || '') && Number(expires) > Date.now()
    && Boolean(nonce && token && matches(token, signature(`${expires}.${nonce}`, secret)));
}

export default {
  async fetch(request) {
    const hosted = process.env.VERCEL === '1' || process.env.RENDER === 'true';
    const secure = hosted || new URL(request.url).protocol === 'https:';
    const secret = process.env.DEMO_SESSION_SECRET || (hosted ? null : localSecret);
    const email = process.env.DEMO_EMAIL || defaultEmail;
    const password = process.env.DEMO_PASSWORD || defaultPassword;
    const showDemoCredentials = email === defaultEmail && password === defaultPassword;
    const json = (data, status = 200, headers = {}) => Response.json(data, {
      status,
      headers: { 'Cache-Control': 'no-store', ...headers },
    });
    const cookie = (value, age) => `${cookieName}=${value}; Path=/; Max-Age=${age}; HttpOnly; SameSite=Lax${secure ? '; Secure' : ''}`;

    if (!secret) return json({ message: 'The demo sign-in has not been configured.' }, 503);
    if (request.method === 'GET') {
      return json({ signedIn: hasSession(request, secret), showDemoCredentials });
    }
    if (!['POST', 'DELETE'].includes(request.method)) return json({ message: 'Method not allowed.' }, 405);
    const origin = request.headers.get('origin');
    if (origin && new URL(request.url).origin !== origin) return json({ message: 'Invalid origin.' }, 403);
    if (request.method === 'DELETE') return json({}, 200, { 'Set-Cookie': cookie('', 0) });
    if (!request.headers.get('content-type')?.startsWith('application/json')) {
      return json({ message: 'Enter your email and password.' }, 400);
    }
    const body = await request.json().catch(() => null);
    const inputEmail = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const inputPassword = typeof body?.password === 'string' ? body.password : '';
    const emailMatches = matches(inputEmail, email.toLowerCase());
    const passwordMatches = matches(inputPassword, password);
    if (!emailMatches || !passwordMatches) return json({ message: 'Email or password is incorrect.' }, 401);

    const session = `${Date.now() + cookieLifetime * 1000}.${randomBytes(18).toString('base64url')}`;
    return json({}, 200, { 'Set-Cookie': cookie(`${session}.${signature(session, secret)}`, cookieLifetime) });
  },
};
