import { CodeChallengeMethod, OAuth2Client } from 'google-auth-library';

export function createGoogleClient({ clientId, clientSecret, redirectUri }) {
  const client = new OAuth2Client({ clientId, clientSecret, redirectUri });

  return {
    async createLogin({ state, nonce }) {
      const { codeVerifier, codeChallenge } = await client.generateCodeVerifierAsync();
      const url = client.generateAuthUrl({
        scope: ['openid', 'email', 'profile'],
        prompt: 'select_account',
        state,
        nonce,
        code_challenge: codeChallenge,
        code_challenge_method: CodeChallengeMethod.S256,
      });
      return { url, codeVerifier };
    },

    // Returns the verified ID token contents. The tokens themselves are discarded.
    async getIdentity({ code, codeVerifier }) {
      const { tokens } = await client.getToken({ code, codeVerifier });
      // Checks the signature, issuer, audience and expiry.
      const ticket = await client.verifyIdToken({
        idToken: tokens.id_token,
        audience: clientId,
      });
      return ticket.getPayload();
    },
  };
}
