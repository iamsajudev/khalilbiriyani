import { create } from "zustand";

export type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  submittedAt: string;
};

type ContactStore = {
  submissions: ContactSubmission[];
  submitContact: (submission: Omit<ContactSubmission, "id" | "submittedAt">) => void;
};

export const useContactStore = create<ContactStore>((set) => ({
  submissions: [],
  submitContact: (submission) =>
    set((state) => ({
      submissions: [
        ...state.submissions,
        {
          ...submission,
          id: `${Date.now()}-${state.submissions.length}`,
          submittedAt: new Date().toISOString(),
        },
      ],
    })),
}));
