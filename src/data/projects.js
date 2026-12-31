// Personal learning projects. Screenshots use fictional lab data.
export default [
  {
    id: 'supportdesk', title: 'SupportDesk', subtitle: 'IT Support and Asset Tracking', category: 'IT Support',
    img: require('@/assets/images/projects/supportdesk-dashboard.png'),
    imageAlt: 'SupportDesk dashboard showing requests, equipment and troubleshooting records with demo data',
    repository: 'https://github.com/MohamedManssour/SupportDesk',
    summary: 'A local help desk application for organising requests, recording troubleshooting steps and keeping track of equipment.',
    objective: 'Practise the work behind a support ticket: understand the issue, keep useful notes, connect it to the right device and record the outcome.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'SQL / PGlite', 'PowerShell'],
    features: [
      { title: 'Keep requests organised', text: 'Ticket intake, priorities, status changes and activity history keep the details of each request in one place.' },
      { title: 'See the workload and equipment', text: 'The dashboard shows open requests, ticket age and resolution times. An equipment register tracks assignments, warranties and linked tickets.' },
      { title: 'Document the investigation', text: 'Troubleshooting notes, diagnostic report import, a read-only PowerShell collector and CSV exports support a clear record of what was checked.' },
    ],
    learning: 'This project helps me practise prioritisation, support documentation and the connection between a user request and the device involved.',
    scope: 'Personal local learning project using fictional cases. It is designed for practice on a local computer and does not provide production authentication or a hosted support service.',
    images: [
      { src: require('@/assets/images/projects/supportdesk-dashboard.png'), caption: 'Support dashboard with fictional requests and equipment.' },
      { src: require('@/assets/images/projects/supportdesk-assets.png'), caption: 'Equipment register with assignments and asset details.' },
    ],
  },
  {
    id: 'accesslab', title: 'AccessLab', subtitle: 'Account Lifecycle and Permissions', category: 'Identity & Access',
    img: require('@/assets/images/projects/accesslab-report.png'),
    imageAlt: 'AccessLab report showing simulated onboarding, department transfer and offboarding requests',
    repository: 'https://github.com/MohamedManssour/AccessLab',
    summary: 'A PowerShell lab for practising employee onboarding, department transfers and offboarding with fictional accounts.',
    objective: 'Understand how access should change when someone joins, moves to another department or leaves, with a preview and a record of each operation.',
    technologies: ['PowerShell', 'CSV', 'HTML / JSON reports', 'Active Directory concepts', 'Mocked tests'],
    features: [
      { title: 'Check requests before applying them', text: 'CSV validation and a preview step make it possible to review the requested account and group changes first.' },
      { title: 'Practise the account lifecycle', text: 'The simulator handles joiner, mover and leaver requests, including department groups and disabling accounts during offboarding.' },
      { title: 'Leave a readable record', text: 'HTML, JSON and CSV reports show the request, result and final simulated account state. The Active Directory adapter includes lab scope checks and mocked tests.' },
    ],
    learning: 'This project helps me connect account lifecycle concepts with careful input validation, limited scope and clear documentation.',
    scope: 'The demonstrated workflow is simulated: no Windows accounts or permissions are changed. The Active Directory adapter has mocked tests; live domain verification is a separate lab stage.',
    images: [{ src: require('@/assets/images/projects/accesslab-report.png'), caption: 'Generated report from a simulated lifecycle using fictional accounts.' }],
  },
];
