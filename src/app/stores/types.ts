export interface User {
  id: string;
  name: string;
  email?: string;
  // Add LMS specific fields here if needed later (e.g. role, courses enrolled)
}
