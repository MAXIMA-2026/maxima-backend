import {OAuth2Client} from 'google-auth-library';

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';

if (!GOOGLE_CLIENT_ID) {
    throw new Error("GOOGLE_CLIENT_ID is required.");
}

const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID);

export interface VerifiedGoogleUser {
  googleId: string;
  email: string;
  name: string;
}

const verifyGoogleCredential = async(
    credential: string,
): Promise<VerifiedGoogleUser> => {
    const ticket = await googleClient.verifyIdToken({
        idToken: credential,
        audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload?.sub || !payload.email || !payload.name) {
        throw new Error("Invalid Google account payload.");
    }

    if (payload.email_verified !== true) {
        throw new Error("Google email is not verified.");
    }

    return {
        googleId: payload.sub,
        email: payload.email.toLocaleLowerCase(),
        name: payload.name,
    };
}

export { verifyGoogleCredential };
