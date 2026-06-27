export interface PanitiaUser {
    id: string;
    nim: string;
    name: string;
    email: string;
    divisi: string;
    isVerified: boolean;
    updatedAt: Date | null;
}

export interface CreatePanitiaUser {
    nim: string;
    name: string;
    email: string;
    divisi: string;
}

export interface UpdatePanitiaUser {
    nim?: string;
    name?: string;
    email?: string;
    divis?: string;
    isVerified?: boolean;
    acceptedAt?: Date | null;
}
