export enum MailType {
    INTERNAL_REGISTRATION = "INTERNAL_REGISTRATION", //Mahasiswa ya remember
    EXTERNAL_REGISTRATION = "EXTERNAL_REGISTRATION",
    PANITIA_REGISTRATION = "PANITIA_REGISTRATION",
    ORGANISATOR_REGISTRATION = "ORGANISATOR_REGISTRATION",

    PANITIA_ACCEPTANCE = "PANITIA_ACCEPTANCE",
    ORGANISATOR_ACCEPTANCE = "ORGANISATOR_ACCEPTANCE",

    INTERNAL_TICKET = "INTERNAL_TICKET",
    EXTERNAL_TICKET = "EXTERNAL_TICKET",
    
    FORGOT_PASSWORD = "FORGOT_PASSWORD",
    ACCEPTANCE = "ACCEPTANCE",
    ANNOUNCEMENT = "ANNOUNCEMENT",
    REMINDER = "REMINDER",
    //TODO: Can be added later if wanted
}

export type MailJob = {
    type: MailType;
    payload: unknown;
}

export type RegistrationPayload = {
  userId: string;
};

export type ForgotPasswordPayload = {
  email: string;
};

export type ReceiptPayload = {
  userId: string;
  userType: "INTERNAL" | "EXTERNAL";
};

export type AcceptancePayload = {
  userId: string;
  userType: "ORGANISATOR" | "PANITIA";
  status: "ACCEPTED" | "REJECTED";  
};

//TODO: Can be changed this is for custom announcement
export type AnnouncementPayload = {
    recipients?: string[];
    subject: string;
    message: string;
}

// If backend wants to call reminder, furthermore cron job will take care of this one
export type ReminderPayload = {
  reminderType: string;
  targetDate?: string;
};