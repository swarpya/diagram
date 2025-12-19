export interface Node {
  id: string;
  x: number;
  y: number;
  label: string;
  type: 'input' | 'hidden' | 'output' | 'feature' | 'cluster' | 'decision';
  value?: number;
  metadata?: {
    [key: string]: any;
  };
}

export interface Connection {
  from: string;
  to: string;
  weight?: number;
  type?: 'data-flow' | 'decision' | 'cluster-assignment';
  metadata?: {
    [key: string]: any;
  };
}

export interface NetworkStructure {
  nodes: Node[];
  connections: Connection[];
  type: 'neural-network' | 'decision-tree' | 'kmeans' | 'linear-regression';
  metadata?: {
    [key: string]: any;
  };
}

export interface AnimationStep {
  type: 'highlight-node' | 'highlight-connection' | 'update-weight' | 'update-value' | 'split-decision' | 'assign-cluster';
  target: string;
  value?: number;
  duration?: number;
  description?: string;
  metadata?: {
    [key: string]: any;
  };
}