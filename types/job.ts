interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary?: string;
  description: string;
  url: string;
  status: "saved" | "applied" | "rejected" | "interview" | "offer";
  datePosted: Date;
  dateApplied?: Date;
  notes?: string;
}
