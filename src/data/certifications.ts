export type Certification = {
  /** Certification name */
  name: string
  /** Issuing organization */
  issuer: string
  /** Issue date, e.g. "Dec 18, 2026" */
  date?: string
  /** Credential ID / GUID / certificate number */
  credentialId?: string
  /** Verification URL — only where the PDF provides one */
  verifyUrl?: string
  /** Short issuer key for the icon */
  issuerKey?: 'aws' | 'azure' | 'databricks' | 'gcp' | 'other'
}

export const certifications: Certification[] = [
  {
    name: 'Data Engineering Basics for Data Analysts',
    issuer: 'Codebasics',
    date: 'Nov 20, 2026',
    credentialId: 'CB-103-736619',
    verifyUrl: 'https://codebasics.io/certificate/CB-103-736619',
    issuerKey: 'other',
  },
  {
    name: 'Python: Beginner to Advanced For Data Professionals',
    issuer: 'Codebasics',
    date: 'Sep 27, 2026',
    credentialId: 'CB-48-736619',
    verifyUrl: 'https://codebasics.io/certificate/CB-48-736619',
    issuerKey: 'other',
  },
  {
    name: 'SQL Beginner to Advanced For Data Professionals',
    issuer: 'Codebasics',
    date: 'Aug 09, 2026',
    credentialId: 'CB-50-736619',
    verifyUrl: 'https://codebasics.io/certificate/CB-50-736619',
    issuerKey: 'other',
  },
  {
    name: 'Full Stack Web Development With MERN STACK & GenAI 2025',
    issuer: 'Udemy · Masynctech Coding School',
    date: 'June 28, 2025',
    credentialId: 'UC-1403a0dd-4951-4f3e-bd17-118b342e473f',
    verifyUrl: 'https://ude.my/UC-1403a0dd-4951-4f3e-bd17-118b342e473f',
    issuerKey: 'other',
  },
]