import resumeData from '@/data/resume.json';

export type PodStatus = 'Running' | 'Completed' | 'Pending';

export interface Pod {
  id: string;
  label: string;
  status: PodStatus;
  detail?: string;
  techStack?: string[];
}

export interface Deployment {
  id: string;
  name: string;
  displayName: string;
  replicas: number;
  pods: Pod[];
  period?: string;
  description?: string;
  metrics?: Record<string, string>;
}

export interface ConfigMap {
  name: string;
  label: string;
  data: string[];
  proficiency?: number;
}

export interface Service {
  id: string;
  name: string;
  type: 'LoadBalancer' | 'NodePort' | 'ClusterIP';
  date?: string;
  organization?: string;
}

export interface Namespace {
  id: string;
  name: string;
  displayName: string;
  color: string;
  deployments?: Deployment[];
  configMaps?: ConfigMap[];
  services?: Service[];
  position: { x: number; y: number; z: number };
}

export interface K8sCluster {
  name: string;
  version: string;
  status: string;
  namespaces: Namespace[];
  totalPods: number;
  totalDeployments: number;
}

export function buildCluster(): K8sCluster {
  const namespaces: Namespace[] = [
    {
      id: 'professional-experience',
      name: 'professional-experience',
      displayName: 'Professional Experience',
      color: '#326CE5',
      position: { x: -40, y: 0, z: 0 },
      deployments: resumeData.experience.map((exp) => ({
        id: exp.id,
        name: exp.id,
        displayName: `${exp.company} - ${exp.role}`,
        replicas: 1,
        period: exp.period,
        description: exp.description,
        metrics: exp.metrics as unknown as Record<string, string>,
        pods: exp.highlights.map((h, i) => ({
          id: `${exp.id}-pod-${i}`,
          label: h,
          status: (exp.current ? 'Running' : 'Completed') as PodStatus,
          techStack: exp.techStack,
        })),
      })),
    },
    {
      id: 'education',
      name: 'education',
      displayName: 'Education',
      color: '#8B5CF6',
      position: { x: 40, y: 0, z: 0 },
      deployments: resumeData.education.map((edu) => ({
        id: edu.id,
        name: edu.id,
        displayName: `${edu.institution} - ${edu.degree}`,
        replicas: 1,
        period: edu.period,
        pods: edu.coursework.map((c, i) => ({
          id: `${edu.id}-pod-${i}`,
          label: c,
          status: (edu.current ? 'Running' : 'Completed') as PodStatus,
        })),
      })),
    },
    {
      id: 'projects',
      name: 'projects',
      displayName: 'Projects',
      color: '#FF6B35',
      position: { x: 0, y: 0, z: -40 },
      deployments: resumeData.projects.map((proj) => ({
        id: proj.id,
        name: proj.id,
        displayName: proj.name,
        replicas: 1,
        period: proj.period,
        description: proj.description,
        pods: proj.highlights.map((h, i) => ({
          id: `${proj.id}-pod-${i}`,
          label: h,
          status: (proj.current ? 'Running' : 'Completed') as PodStatus,
          techStack: proj.techStack,
        })),
      })),
    },
    {
      id: 'skills',
      name: 'skills',
      displayName: 'Skills',
      color: '#00D9C0',
      position: { x: 0, y: 0, z: 40 },
      configMaps: Object.entries(resumeData.skills).map(([key, val]) => ({
        name: key,
        label: val.label,
        data: val.items,
        proficiency: val.proficiency,
      })),
    },
    {
      id: 'community',
      name: 'community',
      displayName: 'Community & Speaking',
      color: '#10B981',
      position: { x: 40, y: 0, z: 40 },
      services: resumeData.community.map((c) => ({
        id: c.id,
        name: c.title,
        type: (c.type === 'organizer'
          ? 'LoadBalancer'
          : 'NodePort') as Service['type'],
        date: 'date' in c ? (c as { date: string }).date : undefined,
        organization: c.organization,
      })),
    },
  ];

  let totalPods = 0;
  let totalDeployments = 0;
  namespaces.forEach((ns) => {
    if (ns.deployments) {
      totalDeployments += ns.deployments.length;
      ns.deployments.forEach((d) => {
        totalPods += d.pods.length;
      });
    }
  });

  return {
    name: resumeData.personal.name,
    version: 'v1.0.0',
    status: 'All Systems Operational',
    namespaces,
    totalPods,
    totalDeployments,
  };
}

export function getStatusColor(status: PodStatus): string {
  switch (status) {
    case 'Running':
      return '#10B981';
    case 'Completed':
      return '#326CE5';
    case 'Pending':
      return '#F59E0B';
    default:
      return '#64748B';
  }
}

export function getNamespaceIcon(nsId: string): string {
  switch (nsId) {
    case 'professional-experience':
      return 'briefcase';
    case 'education':
      return 'graduation';
    case 'projects':
      return 'code';
    case 'skills':
      return 'cpu';
    case 'community':
      return 'users';
    default:
      return 'box';
  }
}
