export const internship = {
  role: 'Full Stack Developer Intern',
  company: 'Cybria Secure',
  dates: 'January – July 2026',
  location: 'Kolhapur, Maharashtra',
  summary: 'I worked on a backend that accepted jobs, processed them in the background, and reported their status to users.',
  contributions: [
    { title: 'Job submission and reporting', detail: 'Built Node.js and Express REST APIs for job submission, history, and reporting. Used MongoDB to store the records and worked as part of a three-intern team.' },
    { title: 'Background processing', detail: 'Implemented BullMQ job queues to handle processing away from the request that submitted the work.' },
    { title: 'Live job status', detail: 'Used Socket.IO to send job-status updates to the interface.' },
  ],
  stack: ['Node.js', 'Express', 'MongoDB', 'BullMQ', 'Socket.IO'],
}

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  school: 'Sanjay Ghodawat University, Kolhapur',
  dates: 'September 2022 – June 2026',
}