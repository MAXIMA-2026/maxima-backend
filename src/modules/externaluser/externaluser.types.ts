export interface ExternalUser {
  id: string;
  googleId: string;
  email: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExternalUserInput {
  googleId: string;
  email: string;
  name: string;
}

export interface UpdateExternalUserInput {
  googleId?: string;
  email?: string;
  name?: string;
}

export interface ExternalRegistrationMailPayload {
  userId: string;
}