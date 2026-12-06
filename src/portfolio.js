const github = 'https://github.com/GowthamGottimukkala';

export const links = {
  github,
  email: 'mailto:venkatagowthamg@gmail.com',
  resume:
    'https://drive.google.com/file/d/1K397AdqqG-A4JiedoBralrlmQvbAPr09/view?usp=sharing',
  linkedin: 'https://www.linkedin.com/in/venkatagowthamg/',
};

export const caseStudies = [
  {
    id: 'partner-central',
    company: 'Amazon Web Services',
    title: 'AWS Partner Central agents',
    description:
      'Helped ship AI agents that surface customer insights and help AWS partners move sales opportunities forward.',
    contribution:
      'I built agent tools, streamed responses, and worked on approval flows for actions that need human review. I also prototyped running agents as separate services using the Agent2Agent protocol.',
    stack: ['Strands Agents', 'Streaming', 'Agent2Agent'],
    source: {
      text: 'Read the AWS launch post',
      href: 'https://aws.amazon.com/blogs/apn/introducing-aws-partner-central-agents/',
    },
  },
  {
    id: 'marketplace',
    company: 'Amazon Web Services',
    title: 'Deployed on AWS verification',
    description:
      'Built the seller experience for submitting SaaS hosting details and getting verification results in AWS Marketplace.',
    contribution:
      'I worked across the submission UI and the results API, including access checks that let sellers see only their own products. I helped take the release through security review, testing, and launch.',
    stack: ['AWS Marketplace', 'React', 'Java'],
    source: {
      text: 'View the Marketplace documentation',
      href: 'https://docs.aws.amazon.com/marketplace/latest/userguide/product-preparation.html',
    },
  },
  {
    id: 'assessments',
    company: 'Amazon Web Services',
    title: 'Automated specialization renewals',
    description:
      'Automated recurring assessments for AWS Partner Specializations, replacing manual review steps with scheduled workflows.',
    contribution:
      'I extended the service to discover records through Salesforce and run assessments asynchronously. Queues and separate concurrency limits let discovery and assessment run at rates their dependencies could handle.',
    stack: ['Step Functions', 'SQS', 'Salesforce'],
  },
  {
    id: 'order-management',
    company: 'Lowe’s',
    title: 'Order fulfillment and recovery',
    description:
      'Built and operated a Kafka-backed service that helps decide how customer orders can be fulfilled.',
    contribution:
      'I automated retry handling for transient failures, added a retry limit and a dead-letter topic, and built dashboards for order throughput and service health.',
    stack: ['Java', 'Spring Boot', 'Kafka'],
  },
  {
    id: 'factory-monitoring',
    company: 'Ciphense',
    title: 'Real-time factory monitoring',
    description:
      'Helped textile factories in India replace paper tracking with live production dashboards fed by low-cost devices.',
    contribution:
      'I helped move the product from camera-based pilots to workstation sensors, built real-time backend and dashboard features, and implemented over-the-air updates so devices could be maintained in place.',
    stack: ['IoT', 'Socket.IO', 'React'],
  },
];

export const projects = [
  {
    title: 'Splitwise Expense Report',
    description:
      'Breaks down my share of Splitwise expenses by category and sends the results to Telegram.',
    stack: 'Python, Cloudflare Workers',
    href: `${github}/splitwise-expense-report`,
    artwork: 'bars',
  },
  {
    title: 'I3D Video Feature Extractor',
    description:
      'Extracts clip-level features with a 3D ResNet-50 for experiments in video anomaly detection.',
    stack: 'PyTorch, FFmpeg',
    href: `${github}/I3D_Feature_Extraction_resnet`,
    artwork: 'film',
  },
  {
    title: 'Minesweeper-LLM',
    description:
      'Reads a game board from screenshots and gives an AI character visual context. Our team placed runner-up in the Toren AI challenge at ShellHacks 2023.',
    stack: 'Python, OpenCV, OCR',
    href: `${github}/minesweeper-llm`,
    artwork: 'tiles',
  },
];

export const experience = [
  {
    company: 'Amazon Web Services',
    role: 'Software Development Engineer II',
    dates: 'Jul 2024 – Present',
    detail: 'Partner Central and AWS Marketplace',
  },
  {
    company: 'University of Florida',
    role: 'Graduate Student Assistant',
    dates: 'Mar 2023 – May 2024',
    detail:
      'Built data-processing and research tools for Health Outcomes & Biomedical Informatics.',
  },
  {
    company: 'Lowe’s',
    role: 'Associate Software Engineer',
    dates: 'Jun 2021 – Jul 2022',
    detail: 'Order management, observability, and CI/CD.',
  },
  {
    company: 'Ciphense',
    role: 'Software Engineer',
    dates: 'May 2020 – May 2021',
    detail: 'Real-time software and IoT for textile factories.',
  },
  {
    company: 'Oorwin Labs',
    role: 'Data Science Intern',
    dates: 'May 2019 – Jun 2019',
  },
];
