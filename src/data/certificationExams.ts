import { Exam } from '../types';

export const certificationExams: Exam[] = [
  {
    id: 'aws-ans',
    title: 'AWS Certified Advanced Networking Speciality',
    description: 'Advanced networking concepts and AWS networking services',
    timeLimit: 180,
    passingScore: 75,
    category: 'Cloud Computing',
    createdAt: new Date(),
    questions: [
      {
        id: 'ans-1',
        question: 'Which AWS service provides a managed DNS service?',
        options: [
          'Amazon Route 53',
          'Amazon CloudFront',
          'Amazon VPC',
          'Amazon Direct Connect'
        ],
        correctAnswer: 0,
        explanation: 'Amazon Route 53 is AWS\'s scalable DNS web service.',
        category: 'DNS Services',
        difficulty: 'easy'
      },
      {
        id: 'ans-2',
        question: 'What is the maximum bandwidth of AWS Direct Connect?',
        options: [
          '1 Gbps',
          '10 Gbps',
          '100 Gbps',
          '1 Tbps'
        ],
        correctAnswer: 2,
        explanation: 'AWS Direct Connect supports up to 100 Gbps per connection.',
        category: 'Direct Connect',
        difficulty: 'medium'
      },
      {
        id: 'ans-3',
        question: 'Which protocol is used by AWS VPN for site-to-site connections?',
        options: [
          'IPSec',
          'SSL/TLS',
          'HTTP/HTTPS',
          'FTP'
        ],
        correctAnswer: 0,
        explanation: 'AWS VPN uses IPSec protocol for secure site-to-site connections.',
        category: 'VPN Services',
        difficulty: 'medium'
      },
      {
        id: 'ans-4',
        question: 'What is the purpose of AWS Transit Gateway?',
        options: [
          'To store data',
          'To connect VPCs and on-premises networks',
          'To manage users',
          'To monitor performance'
        ],
        correctAnswer: 1,
        explanation: 'AWS Transit Gateway connects VPCs and on-premises networks through a central hub.',
        category: 'Transit Gateway',
        difficulty: 'hard'
      },
      {
        id: 'ans-5',
        question: 'Which AWS service provides load balancing at the application layer?',
        options: [
          'Network Load Balancer',
          'Classic Load Balancer',
          'Application Load Balancer',
          'Gateway Load Balancer'
        ],
        correctAnswer: 2,
        explanation: 'Application Load Balancer operates at Layer 7 (application layer).',
        category: 'Load Balancing',
        difficulty: 'medium'
      }
    ]
  },
  {
    id: 'aws-cp',
    title: 'AWS Certified Cloud Practitioner (CLF-C02)',
    description: 'Foundational understanding of AWS Cloud concepts and services - Complete 239 question set',
    timeLimit: 90,
    passingScore: 70,
    category: 'Cloud Computing',
    createdAt: new Date(),
    questions: [
      {
        id: 'clf-c02-1',
        question: 'A company plans to use an Amazon Snowball Edge device to transfer files to the AWS Cloud. Which activities related to a Snowball Edge device are available to the company at no cost?',
        options: [
          'Use of the Snowball Edge appliance for a 10-day period',
          'The transfer of data out of Amazon S3 and to the Snowball Edge appliance',
          'The transfer of data from the Snowball Edge appliance into Amazon S3',
          'Daily use of the Snowball Edge appliance after 10 days'
        ],
        correctAnswer: 2,
        explanation: 'The transfer of data from the Snowball Edge appliance into Amazon S3 is free. Data transfer into AWS is always free.',
        category: 'Data Transfer',
        difficulty: 'medium'
      },
      {
        id: 'clf-c02-2',
        question: 'A company has deployed applications on Amazon EC2 instances. The company needs to assess application vulnerabilities and must identify infrastructure deployments that do not meet best practices. Which AWS service can the company use to meet these requirements?',
        options: [
          'AWS Trusted Advisor',
          'Amazon Inspector',
          'AWS Config',
          'Amazon GuardDuty'
        ],
        correctAnswer: 1,
        explanation: 'Amazon Inspector automatically assesses applications for vulnerabilities and deviations from best practices.',
        category: 'Security',
        difficulty: 'medium'
      },
      {
        id: 'clf-c02-3',
        question: 'A company has a centralized group of users with large file storage requirements that have exceeded the space available on premises. The company wants to extend its file storage capabilities for this group while retaining the performance benefit of sharing content locally. What is the MOST operationally efficient AWS solution for this scenario?',
        options: [
          'Create an Amazon S3 bucket for each user. Mount each bucket by using an S3 file system mounting utility.',
          'Configure and deploy an AWS Storage Gateway file gateway. Connect each user\'s workstation to the file gateway.',
          'Move each user\'s working environment to Amazon WorkSpaces. Set up an Amazon WorkDocs account for each user.',
          'Deploy an Amazon EC2 instance and attach an Amazon Elastic Block Store (Amazon EBS) Provisioned IOPS volume. Share the EBS volume directly with the users.'
        ],
        correctAnswer: 1,
        explanation: 'AWS Storage Gateway file gateway provides seamless integration between on-premises file systems and Amazon S3, allowing users to access files locally while storing them in the cloud.',
        category: 'Storage',
        difficulty: 'hard'
      },
      {
        id: 'clf-c02-4',
        question: 'According to security best practices, how should an Amazon EC2 instance be given access to an Amazon S3 bucket?',
        options: [
          'Hard code an IAM user\'s secret key and access key directly in the application, and upload the file.',
          'Store the IAM user\'s secret key and access key in a text file on the EC2 instance, read the keys, then upload the file.',
          'Have the EC2 instance assume a role to obtain the privileges to upload the file.',
          'Modify the S3 bucket policy so that any service can upload to it at any time.'
        ],
        correctAnswer: 2,
        explanation: 'Using IAM roles is the most secure method. Roles provide temporary credentials and eliminate the need to store long-term access keys.',
        category: 'Security',
        difficulty: 'medium'
      },
      {
        id: 'clf-c02-5',
        question: 'Which option is a customer responsibility when using Amazon DynamoDB under the AWS Shared Responsibility Model?',
        options: [
          'Physical security of DynamoDB',
          'Patching of DynamoDB',
          'Access to DynamoDB tables',
          'Encryption of data at rest in DynamoDB'
        ],
        correctAnswer: 2,
        explanation: 'Customers are responsible for managing access to their DynamoDB tables through IAM policies and permissions.',
        category: 'Security',
        difficulty: 'easy'
      },
      {
        id: 'clf-c02-6',
        question: 'Which option is a perspective that includes foundational capabilities of the AWS Cloud Adoption Framework (AWS CAF)?',
        options: [
          'Sustainability',
          'Performance efficiency',
          'Governance',
          'Reliability'
        ],
        correctAnswer: 2,
        explanation: 'Governance is one of the six perspectives in AWS CAF that includes foundational capabilities.',
        category: 'AWS CAF',
        difficulty: 'medium'
      },
      {
        id: 'clf-c02-7',
        question: 'A company is running and managing its own Docker environment on Amazon EC2 instances. The company wants an alternative to help manage cluster size, scheduling, and environment maintenance. Which AWS service meets these requirements?',
        options: [
          'AWS Lambda',
          'Amazon RDS',
          'AWS Fargate',
          'Amazon Athena'
        ],
        correctAnswer: 2,
        explanation: 'AWS Fargate is a serverless compute engine for containers that handles cluster management, scheduling, and maintenance.',
        category: 'Containers',
        difficulty: 'medium'
      },
      {
        id: 'clf-c02-8',
        question: 'A company wants to run a NoSQL database on Amazon EC2 instances. Which task is the responsibility of AWS in this scenario?',
        options: [
          'Update the guest operating system of the EC2 instances.',
          'Maintain high availability at the database layer.',
          'Patch the physical infrastructure that hosts the EC2 instances.',
          'Configure the security group firewall.'
        ],
        correctAnswer: 2,
        explanation: 'AWS is responsible for patching and maintaining the physical infrastructure that hosts EC2 instances.',
        category: 'Shared Responsibility',
        difficulty: 'easy'
      },
      {
        id: 'clf-c02-9',
        question: 'Which AWS services or tools can identify rightsizing opportunities for Amazon EC2 instances? (Choose two.)',
        options: [
          'AWS Cost Explorer',
          'AWS Billing Conductor',
          'Amazon CodeGuru',
          'Amazon SageMaker',
          'AWS Compute Optimizer'
        ],
        correctAnswer: [0, 4],
        explanation: 'AWS Cost Explorer and AWS Compute Optimizer can identify rightsizing opportunities for EC2 instances.',
        category: 'Cost Optimization',
        difficulty: 'medium'
      },
      {
        id: 'clf-c02-10',
        question: 'Which of the following are benefits of using AWS Trusted Advisor? (Choose two.)',
        options: [
          'Providing high-performance container orchestration',
          'Creating and rotating encryption keys',
          'Detecting underutilized resources to save costs',
          'Improving security by proactively monitoring the AWS environment',
          'Implementing enforced tagging across AWS resources'
        ],
        correctAnswer: [2, 3],
        explanation: 'AWS Trusted Advisor helps detect underutilized resources to save costs and improves security through proactive monitoring.',
        category: 'AWS Trusted Advisor',
        difficulty: 'medium'
      }
    ]
  },
  {
    id: 'aws-dev',
    title: 'AWS Developer Associate',
    description: 'Developing and maintaining applications on AWS platform',
    timeLimit: 130,
    passingScore: 72,
    category: 'Cloud Computing',
    createdAt: new Date(),
    questions: [
      {
        id: 'dev-1',
        question: 'Which AWS service is used for serverless compute?',
        options: [
          'Amazon EC2',
          'Amazon Lambda',
          'Amazon ECS',
          'Amazon EKS'
        ],
        correctAnswer: 1,
        explanation: 'AWS Lambda provides serverless compute service.',
        category: 'Serverless',
        difficulty: 'easy'
      },
      {
        id: 'dev-2',
        question: 'What is the purpose of AWS API Gateway?',
        options: [
          'To store data',
          'To create and manage APIs',
          'To manage users',
          'To monitor applications'
        ],
        correctAnswer: 1,
        explanation: 'AWS API Gateway helps developers create, publish, and manage APIs.',
        category: 'API Management',
        difficulty: 'medium'
      },
      {
        id: 'dev-3',
        question: 'Which AWS service provides managed databases?',
        options: [
          'Amazon RDS',
          'Amazon S3',
          'Amazon EC2',
          'Amazon Lambda'
        ],
        correctAnswer: 0,
        explanation: 'Amazon RDS provides managed relational databases.',
        category: 'Database',
        difficulty: 'easy'
      },
      {
        id: 'dev-4',
        question: 'What is AWS CodeDeploy used for?',
        options: [
          'To write code',
          'To deploy applications',
          'To manage users',
          'To store data'
        ],
        correctAnswer: 1,
        explanation: 'AWS CodeDeploy automates application deployments.',
        category: 'DevOps',
        difficulty: 'medium'
      },
      {
        id: 'dev-5',
        question: 'Which AWS service provides content delivery?',
        options: [
          'Amazon S3',
          'Amazon CloudFront',
          'Amazon EC2',
          'Amazon RDS'
        ],
        correctAnswer: 1,
        explanation: 'Amazon CloudFront is AWS\'s content delivery network.',
        category: 'CDN',
        difficulty: 'easy'
      }
    ]
  },
  {
    id: 'aws-devops',
    title: 'AWS DevOps Engineer Professional',
    description: 'Advanced DevOps practices and AWS services for continuous delivery',
    timeLimit: 180,
    passingScore: 75,
    category: 'Cloud Computing',
    createdAt: new Date(),
    questions: [
      {
        id: 'devops-1',
        question: 'What is AWS CodePipeline?',
        options: [
          'A code editor',
          'A continuous integration and continuous delivery service',
          'A database service',
          'A monitoring service'
        ],
        correctAnswer: 1,
        explanation: 'AWS CodePipeline is a fully managed continuous integration and continuous delivery service.',
        category: 'CI/CD',
        difficulty: 'medium'
      },
      {
        id: 'devops-2',
        question: 'Which AWS service provides infrastructure as code?',
        options: [
          'AWS CloudFormation',
          'Amazon S3',
          'Amazon EC2',
          'Amazon Lambda'
        ],
        correctAnswer: 0,
        explanation: 'AWS CloudFormation provides infrastructure as code capabilities.',
        category: 'IaC',
        difficulty: 'medium'
      },
      {
        id: 'devops-3',
        question: 'What is AWS Systems Manager used for?',
        options: [
          'To store data',
          'To manage and configure EC2 instances',
          'To manage users',
          'To monitor networks'
        ],
        correctAnswer: 1,
        explanation: 'AWS Systems Manager helps manage and configure EC2 instances and other AWS resources.',
        category: 'Systems Management',
        difficulty: 'hard'
      },
      {
        id: 'devops-4',
        question: 'Which AWS service provides container orchestration?',
        options: [
          'Amazon ECS',
          'Amazon S3',
          'Amazon RDS',
          'Amazon Lambda'
        ],
        correctAnswer: 0,
        explanation: 'Amazon ECS provides container orchestration service.',
        category: 'Containers',
        difficulty: 'medium'
      },
      {
        id: 'devops-5',
        question: 'What is AWS CloudWatch used for?',
        options: [
          'To store data',
          'To monitor and observe resources',
          'To manage users',
          'To deploy applications'
        ],
        correctAnswer: 1,
        explanation: 'AWS CloudWatch provides monitoring and observability for AWS resources.',
        category: 'Monitoring',
        difficulty: 'medium'
      }
    ]
  },
  {
    id: 'aws-security',
    title: 'AWS Security Speciality',
    description: 'Advanced security concepts and AWS security services',
    timeLimit: 180,
    passingScore: 75,
    category: 'Cybersecurity',
    createdAt: new Date(),
    questions: [
      {
        id: 'sec-1',
        question: 'What is AWS IAM?',
        options: [
          'A database service',
          'Identity and Access Management service',
          'A compute service',
          'A storage service'
        ],
        correctAnswer: 1,
        explanation: 'AWS IAM provides identity and access management for AWS resources.',
        category: 'Identity Management',
        difficulty: 'easy'
      },
      {
        id: 'sec-2',
        question: 'Which AWS service provides encryption at rest?',
        options: [
          'Amazon S3',
          'AWS KMS',
          'Amazon EC2',
          'Amazon Lambda'
        ],
        correctAnswer: 1,
        explanation: 'AWS KMS (Key Management Service) provides encryption at rest capabilities.',
        category: 'Encryption',
        difficulty: 'medium'
      },
      {
        id: 'sec-3',
        question: 'What is AWS WAF used for?',
        options: [
          'To store data',
          'To protect web applications from common attacks',
          'To manage users',
          'To monitor networks'
        ],
        correctAnswer: 1,
        explanation: 'AWS WAF (Web Application Firewall) protects web applications from common attacks.',
        category: 'Web Security',
        difficulty: 'medium'
      },
      {
        id: 'sec-4',
        question: 'Which AWS service provides security monitoring?',
        options: [
          'Amazon S3',
          'Amazon GuardDuty',
          'Amazon EC2',
          'Amazon RDS'
        ],
        correctAnswer: 1,
        explanation: 'Amazon GuardDuty provides threat detection and security monitoring.',
        category: 'Threat Detection',
        difficulty: 'hard'
      },
      {
        id: 'sec-5',
        question: 'What is AWS Config used for?',
        options: [
          'To store data',
          'To assess, audit, and evaluate AWS resource configurations',
          'To manage users',
          'To deploy applications'
        ],
        correctAnswer: 1,
        explanation: 'AWS Config assesses, audits, and evaluates AWS resource configurations.',
        category: 'Compliance',
        difficulty: 'hard'
      }
    ]
  },
  {
    id: 'aws-saa',
    title: 'AWS Solutions Architect Associate',
    description: 'Designing distributed systems on AWS platform',
    timeLimit: 130,
    passingScore: 72,
    category: 'Cloud Computing',
    createdAt: new Date(),
    questions: [
      {
        id: 'saa-1',
        question: 'What is the purpose of Amazon VPC?',
        options: [
          'To store data',
          'To create a virtual network in AWS',
          'To manage users',
          'To monitor applications'
        ],
        correctAnswer: 1,
        explanation: 'Amazon VPC allows you to create a virtual network in AWS.',
        category: 'Networking',
        difficulty: 'easy'
      },
      {
        id: 'saa-2',
        question: 'Which AWS service provides auto-scaling?',
        options: [
          'Amazon CloudWatch',
          'AWS Auto Scaling',
          'Amazon S3',
          'Amazon RDS'
        ],
        correctAnswer: 1,
        explanation: 'AWS Auto Scaling automatically adjusts capacity to maintain steady performance.',
        category: 'Scaling',
        difficulty: 'medium'
      },
      {
        id: 'saa-3',
        question: 'What is Amazon S3 used for?',
        options: [
          'To run virtual machines',
          'To store and retrieve any amount of data',
          'To manage databases',
          'To process big data'
        ],
        correctAnswer: 1,
        explanation: 'Amazon S3 is designed for storing and retrieving any amount of data.',
        category: 'Storage',
        difficulty: 'easy'
      },
      {
        id: 'saa-4',
        question: 'Which AWS service provides load balancing?',
        options: [
          'Amazon S3',
          'Elastic Load Balancer',
          'Amazon RDS',
          'Amazon Lambda'
        ],
        correctAnswer: 1,
        explanation: 'Elastic Load Balancer distributes incoming traffic across multiple targets.',
        category: 'Load Balancing',
        difficulty: 'medium'
      },
      {
        id: 'saa-5',
        question: 'What is Amazon RDS used for?',
        options: [
          'To store files',
          'To manage relational databases',
          'To run applications',
          'To process data'
        ],
        correctAnswer: 1,
        explanation: 'Amazon RDS makes it easy to set up, operate, and scale relational databases.',
        category: 'Database',
        difficulty: 'easy'
      }
    ]
  },
  {
    id: 'aws-sap',
    title: 'AWS Solutions Architect Professional',
    description: 'Advanced architectural patterns and AWS services for complex solutions',
    timeLimit: 180,
    passingScore: 75,
    category: 'Cloud Computing',
    createdAt: new Date(),
    questions: [
      {
        id: 'sap-1',
        question: 'What is AWS Well-Architected Framework?',
        options: [
          'A pricing model',
          'A set of best practices for building secure applications',
          'A deployment tool',
          'A monitoring service'
        ],
        correctAnswer: 1,
        explanation: 'AWS Well-Architected Framework provides best practices for building secure, high-performing applications.',
        category: 'Architecture',
        difficulty: 'medium'
      },
      {
        id: 'sap-2',
        question: 'Which AWS service provides multi-region disaster recovery?',
        options: [
          'Amazon S3',
          'AWS CloudFormation',
          'Amazon Route 53',
          'Amazon RDS'
        ],
        correctAnswer: 2,
        explanation: 'Amazon Route 53 provides DNS failover for multi-region disaster recovery.',
        category: 'Disaster Recovery',
        difficulty: 'hard'
      },
      {
        id: 'sap-3',
        question: 'What is AWS Organizations used for?',
        options: [
          'To store data',
          'To centrally manage multiple AWS accounts',
          'To manage users',
          'To monitor networks'
        ],
        correctAnswer: 1,
        explanation: 'AWS Organizations helps centrally manage multiple AWS accounts.',
        category: 'Account Management',
        difficulty: 'hard'
      },
      {
        id: 'sap-4',
        question: 'Which AWS service provides serverless data warehousing?',
        options: [
          'Amazon S3',
          'Amazon Redshift',
          'Amazon RDS',
          'Amazon DynamoDB'
        ],
        correctAnswer: 1,
        explanation: 'Amazon Redshift provides serverless data warehousing capabilities.',
        category: 'Data Analytics',
        difficulty: 'hard'
      },
      {
        id: 'sap-5',
        question: 'What is AWS CloudTrail used for?',
        options: [
          'To store data',
          'To log and monitor API calls',
          'To manage users',
          'To deploy applications'
        ],
        correctAnswer: 1,
        explanation: 'AWS CloudTrail logs and monitors API calls for security and compliance.',
        category: 'Logging',
        difficulty: 'medium'
      }
    ]
  },
  {
    id: 'aws-sysops',
    title: 'AWS SysOps Administrator Associate',
    description: 'Deploying, managing, and operating systems on AWS',
    timeLimit: 130,
    passingScore: 72,
    category: 'Cloud Computing',
    createdAt: new Date(),
    questions: [
      {
        id: 'sysops-1',
        question: 'What is AWS CloudFormation used for?',
        options: [
          'To store data',
          'To create and manage AWS resources using templates',
          'To manage users',
          'To monitor networks'
        ],
        correctAnswer: 1,
        explanation: 'AWS CloudFormation creates and manages AWS resources using templates.',
        category: 'Infrastructure as Code',
        difficulty: 'medium'
      },
      {
        id: 'sysops-2',
        question: 'Which AWS service provides monitoring and alerting?',
        options: [
          'Amazon S3',
          'Amazon CloudWatch',
          'Amazon RDS',
          'Amazon Lambda'
        ],
        correctAnswer: 1,
        explanation: 'Amazon CloudWatch provides monitoring and alerting for AWS resources.',
        category: 'Monitoring',
        difficulty: 'easy'
      },
      {
        id: 'sysops-3',
        question: 'What is AWS Systems Manager used for?',
        options: [
          'To store data',
          'To manage and configure EC2 instances',
          'To manage users',
          'To monitor networks'
        ],
        correctAnswer: 1,
        explanation: 'AWS Systems Manager helps manage and configure EC2 instances.',
        category: 'Systems Management',
        difficulty: 'medium'
      },
      {
        id: 'sysops-4',
        question: 'Which AWS service provides backup and recovery?',
        options: [
          'Amazon S3',
          'AWS Backup',
          'Amazon RDS',
          'Amazon Lambda'
        ],
        correctAnswer: 1,
        explanation: 'AWS Backup provides centralized backup and recovery services.',
        category: 'Backup',
        difficulty: 'medium'
      },
      {
        id: 'sysops-5',
        question: 'What is AWS Config used for?',
        options: [
          'To store data',
          'To assess and audit AWS resource configurations',
          'To manage users',
          'To deploy applications'
        ],
        correctAnswer: 1,
        explanation: 'AWS Config assesses and audits AWS resource configurations.',
        category: 'Compliance',
        difficulty: 'medium'
      }
    ]
  },
  {
    id: 'cka',
    title: 'Certified Kubernetes Administrator',
    description: 'Kubernetes cluster administration and management',
    timeLimit: 180,
    passingScore: 66,
    category: 'Container Orchestration',
    createdAt: new Date(),
    questions: [
      {
        id: 'cka-1',
        question: 'What is a Kubernetes Pod?',
        options: [
          'A virtual machine',
          'The smallest deployable unit in Kubernetes',
          'A container',
          'A service'
        ],
        correctAnswer: 1,
        explanation: 'A Pod is the smallest deployable unit in Kubernetes.',
        category: 'Pods',
        difficulty: 'easy'
      },
      {
        id: 'cka-2',
        question: 'Which command is used to create a deployment in Kubernetes?',
        options: [
          'kubectl create deployment',
          'kubectl create pod',
          'kubectl create service',
          'kubectl create namespace'
        ],
        correctAnswer: 0,
        explanation: 'kubectl create deployment is used to create a deployment in Kubernetes.',
        category: 'Deployments',
        difficulty: 'easy'
      },
      {
        id: 'cka-3',
        question: 'What is a Kubernetes Service?',
        options: [
          'A virtual machine',
          'A way to expose applications running on Pods',
          'A container',
          'A namespace'
        ],
        correctAnswer: 1,
        explanation: 'A Service is a way to expose applications running on Pods.',
        category: 'Services',
        difficulty: 'medium'
      },
      {
        id: 'cka-4',
        question: 'Which component manages the Kubernetes cluster?',
        options: [
          'kubelet',
          'kube-proxy',
          'kube-apiserver',
          'etcd'
        ],
        correctAnswer: 2,
        explanation: 'kube-apiserver is the main management component of Kubernetes.',
        category: 'Cluster Components',
        difficulty: 'hard'
      },
      {
        id: 'cka-5',
        question: 'What is a Kubernetes Namespace?',
        options: [
          'A virtual machine',
          'A way to divide cluster resources',
          'A container',
          'A service'
        ],
        correctAnswer: 1,
        explanation: 'A Namespace is a way to divide cluster resources between multiple users.',
        category: 'Namespaces',
        difficulty: 'medium'
      }
    ]
  },
  {
    id: 'comptia-sec-701',
    title: 'CompTIA Security+ SY0-701',
    description: 'Latest CompTIA Security+ certification exam',
    timeLimit: 90,
    passingScore: 75,
    category: 'Cybersecurity',
    createdAt: new Date(),
    questions: [
      {
        id: 'sec701-1',
        question: 'What is the primary purpose of a firewall?',
        options: [
          'To encrypt data',
          'To control network traffic',
          'To authenticate users',
          'To backup data'
        ],
        correctAnswer: 1,
        explanation: 'A firewall controls network traffic based on predefined security rules.',
        category: 'Network Security',
        difficulty: 'easy'
      },
      {
        id: 'sec701-2',
        question: 'Which encryption algorithm is considered most secure?',
        options: [
          'DES',
          '3DES',
          'AES-256',
          'MD5'
        ],
        correctAnswer: 2,
        explanation: 'AES-256 is currently considered the most secure encryption algorithm.',
        category: 'Cryptography',
        difficulty: 'medium'
      },
      {
        id: 'sec701-3',
        question: 'What is social engineering?',
        options: [
          'A type of malware',
          'Manipulating people to gain confidential information',
          'A network attack method',
          'A data encryption technique'
        ],
        correctAnswer: 1,
        explanation: 'Social engineering is the manipulation of people to gain confidential information.',
        category: 'Threats & Vulnerabilities',
        difficulty: 'easy'
      },
      {
        id: 'sec701-4',
        question: 'What is multi-factor authentication (MFA)?',
        options: [
          'Using multiple passwords',
          'Using multiple authentication factors',
          'Using multiple usernames',
          'Using multiple devices'
        ],
        correctAnswer: 1,
        explanation: 'MFA requires multiple authentication factors for access.',
        category: 'Authentication',
        difficulty: 'easy'
      },
      {
        id: 'sec701-5',
        question: 'What is a vulnerability assessment?',
        options: [
          'A type of malware',
          'A systematic review of security weaknesses',
          'A network attack',
          'A data encryption method'
        ],
        correctAnswer: 1,
        explanation: 'A vulnerability assessment is a systematic review of security weaknesses.',
        category: 'Risk Management',
        difficulty: 'medium'
      }
    ]
  },
  {
    id: 'gcp-ace',
    title: 'Google Associate Cloud Engineer',
    description: 'Google Cloud Platform Associate Cloud Engineer certification',
    timeLimit: 120,
    passingScore: 70,
    category: 'Cloud Computing',
    createdAt: new Date(),
    questions: [
      {
        id: 'gcp-ace-1',
        question: 'Which Google Cloud service provides virtual machines?',
        options: [
          'Google Cloud Storage',
          'Compute Engine',
          'Cloud SQL',
          'Cloud Functions'
        ],
        correctAnswer: 1,
        explanation: 'Compute Engine provides virtual machines in Google Cloud.',
        category: 'Compute',
        difficulty: 'easy'
      },
      {
        id: 'gcp-ace-2',
        question: 'What is Google Cloud Storage used for?',
        options: [
          'To run applications',
          'To store and retrieve data',
          'To manage users',
          'To process data'
        ],
        correctAnswer: 1,
        explanation: 'Google Cloud Storage is designed for storing and retrieving data.',
        category: 'Storage',
        difficulty: 'easy'
      },
      {
        id: 'gcp-ace-3',
        question: 'Which Google Cloud service provides managed Kubernetes?',
        options: [
          'Compute Engine',
          'Google Kubernetes Engine (GKE)',
          'Cloud Functions',
          'Cloud SQL'
        ],
        correctAnswer: 1,
        explanation: 'Google Kubernetes Engine (GKE) provides managed Kubernetes clusters.',
        category: 'Containers',
        difficulty: 'medium'
      },
      {
        id: 'gcp-ace-4',
        question: 'What is Google Cloud IAM used for?',
        options: [
          'To store data',
          'To manage access and permissions',
          'To run applications',
          'To process data'
        ],
        correctAnswer: 1,
        explanation: 'Google Cloud IAM manages access and permissions for resources.',
        category: 'Identity & Access',
        difficulty: 'medium'
      },
      {
        id: 'gcp-ace-5',
        question: 'Which Google Cloud service provides serverless computing?',
        options: [
          'Compute Engine',
          'Cloud Functions',
          'Cloud SQL',
          'Cloud Storage'
        ],
        correctAnswer: 1,
        explanation: 'Cloud Functions provides serverless computing capabilities.',
        category: 'Serverless',
        difficulty: 'medium'
      }
    ]
  },
  {
    id: 'gcp-cdl',
    title: 'Google Cloud Digital Leader',
    description: 'Google Cloud Digital Leader certification for business professionals',
    timeLimit: 90,
    passingScore: 70,
    category: 'Cloud Computing',
    createdAt: new Date(),
    questions: [
      {
        id: 'gcp-cdl-1',
        question: 'What is Google Cloud Platform?',
        options: [
          'A social media platform',
          'A suite of cloud computing services',
          'A mobile app',
          'A database service'
        ],
        correctAnswer: 1,
        explanation: 'Google Cloud Platform is a suite of cloud computing services.',
        category: 'Cloud Fundamentals',
        difficulty: 'easy'
      },
      {
        id: 'gcp-cdl-2',
        question: 'What is the benefit of cloud computing?',
        options: [
          'Higher costs',
          'Scalability and flexibility',
          'Less security',
          'More complexity'
        ],
        correctAnswer: 1,
        explanation: 'Cloud computing provides scalability and flexibility benefits.',
        category: 'Cloud Benefits',
        difficulty: 'easy'
      },
      {
        id: 'gcp-cdl-3',
        question: 'What is Google Workspace?',
        options: [
          'A cloud storage service',
          'A suite of productivity and collaboration tools',
          'A database service',
          'A compute service'
        ],
        correctAnswer: 1,
        explanation: 'Google Workspace is a suite of productivity and collaboration tools.',
        category: 'Productivity Tools',
        difficulty: 'easy'
      },
      {
        id: 'gcp-cdl-4',
        question: 'What is data analytics in the cloud?',
        options: [
          'Storing data only',
          'Processing and analyzing data using cloud services',
          'Deleting data',
          'Encrypting data'
        ],
        correctAnswer: 1,
        explanation: 'Data analytics in the cloud involves processing and analyzing data using cloud services.',
        category: 'Data Analytics',
        difficulty: 'medium'
      },
      {
        id: 'gcp-cdl-5',
        question: 'What is digital transformation?',
        options: [
          'Using only physical documents',
          'Using digital technologies to improve business processes',
          'Using only traditional methods',
          'Avoiding technology'
        ],
        correctAnswer: 1,
        explanation: 'Digital transformation uses digital technologies to improve business processes.',
        category: 'Digital Transformation',
        difficulty: 'medium'
      }
    ]
  },
  {
    id: 'terraform-associate',
    title: 'HashiCorp Terraform Associate',
    description: 'Infrastructure as Code using Terraform',
    timeLimit: 60,
    passingScore: 70,
    category: 'DevOps',
    createdAt: new Date(),
    questions: [
      {
        id: 'tf-1',
        question: 'What is Terraform?',
        options: [
          'A programming language',
          'An infrastructure as code tool',
          'A database',
          'A monitoring tool'
        ],
        correctAnswer: 1,
        explanation: 'Terraform is an infrastructure as code tool for building, changing, and versioning infrastructure.',
        category: 'Terraform Basics',
        difficulty: 'easy'
      },
      {
        id: 'tf-2',
        question: 'What is a Terraform provider?',
        options: [
          'A user',
          'A plugin that manages resources',
          'A file',
          'A command'
        ],
        correctAnswer: 1,
        explanation: 'A Terraform provider is a plugin that manages resources for a specific service.',
        category: 'Providers',
        difficulty: 'easy'
      },
      {
        id: 'tf-3',
        question: 'What is a Terraform state file?',
        options: [
          'A configuration file',
          'A file that tracks the current state of infrastructure',
          'A log file',
          'A backup file'
        ],
        correctAnswer: 1,
        explanation: 'A Terraform state file tracks the current state of infrastructure.',
        category: 'State Management',
        difficulty: 'medium'
      },
      {
        id: 'tf-4',
        question: 'What is the command to initialize Terraform?',
        options: [
          'terraform init',
          'terraform plan',
          'terraform apply',
          'terraform destroy'
        ],
        correctAnswer: 0,
        explanation: 'terraform init initializes a Terraform working directory.',
        category: 'Commands',
        difficulty: 'easy'
      },
      {
        id: 'tf-5',
        question: 'What is a Terraform module?',
        options: [
          'A file',
          'A collection of Terraform files in a directory',
          'A command',
          'A provider'
        ],
        correctAnswer: 1,
        explanation: 'A Terraform module is a collection of Terraform files in a directory.',
        category: 'Modules',
        difficulty: 'medium'
      }
    ]
  }
];
