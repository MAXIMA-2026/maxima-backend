export interface ExternalUser {
  id: string;
  googleId: string;
  email: string;
  name: string;
  whatsapp: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExternalUserInput {
  googleId: string;
  email: string;
  name: string;
  whatsapp: string;
}

export interface UpdateExternalUserInput {
  googleId?: string;
  email?: string;
  name?: string;
  whatsapp?: string;
}
