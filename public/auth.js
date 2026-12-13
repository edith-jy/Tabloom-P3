
const loginButton = document.querySelector('#login-button');
const logoutButton = document.querySelector('#logout-button');
const userInfo = document.querySelector('#user-info');
const appContent = document.querySelector('#app-content');
const guestContent = document.querySelector('#guest-content');

const { origin } = window.location;
const callbackQuery = new URLSearchParams(location.search);

const returnedFromAuth0 =
  callbackQuery.has('state') &&
  (callbackQuery.has('code') || callbackQuery.has('error'));

export async function initializeAuth() {
  const response = await fetch('/api/auth-config');

  if (!response.ok) {
    throw new Error('Auth0 configuration could not be loaded.');
  }

  const { domain, clientId, audience } = await response.json();

  const client = await window.auth0.createAuth0Client({
    domain,
    clientId,
    authorizationParams: {
      redirect_uri: origin,
      audience
    }
  });

  if (returnedFromAuth0) {
    try {
      await client.handleRedirectCallback();
    } finally {
      history.replaceState(history.state, '', location.pathname);
    }
  }

  loginButton.addEventListener('click', async () => {
    try {
      await client.loginWithRedirect();
    } catch (error) {
      console.error('Login error:', error);
      userInfo.textContent = 'Could not open login. Try again.';
    }
  });

  logoutButton.addEventListener('click', () => {
    client.logout({
      logoutParams: { returnTo: origin }
    });
  });

  const user = await client.isAuthenticated()
    ? await client.getUser()
    : null;

  loginButton.hidden = Boolean(user);
  logoutButton.hidden = !user;

if (!user) {
  appContent.hidden = true;
  guestContent.hidden = false;
  userInfo.textContent = '';
  return null;
}

guestContent.hidden = true;
appContent.hidden = false;
userInfo.textContent = `${user.name || user.email}`;

  async function getAccessToken() {
    return client.getTokenSilently();
  }

  return { getAccessToken };
}
