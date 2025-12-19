import { NetworkStructure } from '../types/animation';

// Neural Network for MNIST
const neuralNetwork: NetworkStructure = {
  type: 'neural-network',
  nodes: [
    // Input layer
    { id: 'i1', x: 100, y: 100, label: 'P₁', type: 'input' },
    { id: 'i2', x: 100, y: 200, label: 'P₂', type: 'input' },
    { id: 'i3', x: 100, y: 300, label: 'P₃', type: 'input' },
    { id: 'i4', x: 100, y: 400, label: '...', type: 'input' },
    { id: 'i5', x: 100, y: 500, label: 'P₇₈₃', type: 'input' },
    { id: 'i6', x: 100, y: 600, label: 'P₇₈₄', type: 'input' },

    // Hidden layer
    { id: 'h1', x: 300, y: 150, label: 'H₁', type: 'hidden' },
    { id: 'h2', x: 300, y: 300, label: 'H₂', type: 'hidden' },
    { id: 'h3', x: 300, y: 450, label: '...', type: 'hidden' },
    { id: 'h4', x: 300, y: 550, label: 'H₁₂₈', type: 'hidden' },

    // Output layer
    { id: 'o0', x: 500, y: 100, label: '0', type: 'output' },
    { id: 'o1', x: 500, y: 200, label: '1', type: 'output' },
    { id: 'o2', x: 500, y: 300, label: '2', type: 'output' },
    { id: 'o3', x: 500, y: 400, label: '...', type: 'output' },
    { id: 'o8', x: 500, y: 500, label: '8', type: 'output' },
    { id: 'o9', x: 500, y: 600, label: '9', type: 'output' },
  ],
  connections: [
    // Sample connections
    { from: 'i1', to: 'h1', weight: 0.5 },
    { from: 'i1', to: 'h2', weight: 0.3 },
    { from: 'i2', to: 'h1', weight: 0.2 },
    { from: 'i2', to: 'h2', weight: 0.4 },
    { from: 'h1', to: 'o1', weight: 0.7 },
    { from: 'h2', to: 'o1', weight: 0.8 },
  ],
};

// Decision Tree for Iris Classification
const decisionTree: NetworkStructure = {
  type: 'decision-tree',
  nodes: [
    { id: 'root', x: 300, y: 50, label: 'Petal Length > 2.45?', type: 'decision' },
    { id: 'left', x: 150, y: 150, label: 'Setosa', type: 'decision' },
    { id: 'right', x: 450, y: 150, label: 'Petal Width > 1.75?', type: 'decision' },
    { id: 'right-left', x: 300, y: 250, label: 'Versicolor', type: 'decision' },
    { id: 'right-right', x: 600, y: 250, label: 'Virginica', type: 'decision' },
  ],
  connections: [
    { from: 'root', to: 'left', type: 'decision' },
    { from: 'root', to: 'right', type: 'decision' },
    { from: 'right', to: 'right-left', type: 'decision' },
    { from: 'right', to: 'right-right', type: 'decision' },
  ],
};

// K-Means Clustering with scatter plot data
const kMeans: NetworkStructure = {
  type: 'kmeans',
  nodes: [
    // Centroids
    { id: 'c1', x: 200, y: 200, label: 'C₁', type: 'cluster' },
    { id: 'c2', x: 400, y: 200, label: 'C₂', type: 'cluster' },
    { id: 'c3', x: 300, y: 400, label: 'C₃', type: 'cluster' },
    // Data points
    { id: 'p1', x: 150, y: 150, label: 'P₁', type: 'feature' },
    { id: 'p2', x: 450, y: 150, label: 'P₂', type: 'feature' },
    { id: 'p3', x: 250, y: 350, label: 'P₃', type: 'feature' },
    { id: 'p4', x: 350, y: 450, label: 'P₄', type: 'feature' },
    { id: 'p5', x: 180, y: 220, label: 'P₅', type: 'feature' },
    { id: 'p6', x: 420, y: 180, label: 'P₆', type: 'feature' },
    { id: 'p7', x: 280, y: 380, label: 'P₇', type: 'feature' },
  ],
  connections: [
    { from: 'p1', to: 'c1', type: 'cluster-assignment' },
    { from: 'p2', to: 'c2', type: 'cluster-assignment' },
    { from: 'p3', to: 'c3', type: 'cluster-assignment' },
    { from: 'p4', to: 'c3', type: 'cluster-assignment' },
    { from: 'p5', to: 'c1', type: 'cluster-assignment' },
    { from: 'p6', to: 'c2', type: 'cluster-assignment' },
    { from: 'p7', to: 'c3', type: 'cluster-assignment' },
  ],
};

// Linear Regression with actual data points
const linearRegression: NetworkStructure = {
  type: 'linear-regression',
  nodes: [
    // Data points
    { id: 'p1', x: 100, y: 120, label: 'P₁', type: 'feature' },
    { id: 'p2', x: 150, y: 180, label: 'P₂', type: 'feature' },
    { id: 'p3', x: 200, y: 220, label: 'P₃', type: 'feature' },
    { id: 'p4', x: 250, y: 280, label: 'P₄', type: 'feature' },
    { id: 'p5', x: 300, y: 310, label: 'P₅', type: 'feature' },
    { id: 'p6', x: 350, y: 380, label: 'P₆', type: 'feature' },
    { id: 'p7', x: 400, y: 420, label: 'P₇', type: 'feature' },
  ],
  connections: [],
  metadata: {
    regressionLine: [
      { x: 50, y: 80 },
      { x: 450, y: 460 }
    ]
  }
};

const neuralNetworkCode = `{
  "steps": [
    {
      "type": "highlight-node",
      "target": "i1",
      "duration": 800,
      "description": "Input features enter the network"
    },
    {
      "type": "highlight-connection",
      "target": "i1-h1",
      "duration": 1000,
      "description": "Features are weighted and combined in hidden layer"
    },
    {
      "type": "highlight-node",
      "target": "h1",
      "duration": 1200,
      "description": "Hidden layer processes feature combinations"
    },
    {
      "type": "highlight-connection",
      "target": "h1-o1",
      "duration": 1000,
      "description": "Final layer computes class probabilities"
    },
    {
      "type": "highlight-node",
      "target": "o1",
      "duration": 1500,
      "description": "Output shows predicted class"
    }
  ]
}`;

const decisionTreeCode = `{
  "steps": [
    {
      "type": "highlight-node",
      "target": "root",
      "duration": 1000,
      "description": "Check if Petal Length > 2.45"
    },
    {
      "type": "highlight-connection",
      "target": "root-left",
      "duration": 800,
      "description": "If False, classify as Setosa"
    },
    {
      "type": "highlight-node",
      "target": "left",
      "duration": 1000,
      "description": "Sample is Setosa"
    },
    {
      "type": "highlight-connection",
      "target": "root-right",
      "duration": 800,
      "description": "If True, check Petal Width"
    },
    {
      "type": "highlight-node",
      "target": "right",
      "duration": 1000,
      "description": "Check if Petal Width > 1.75"
    }
  ]
}`;

const kMeansCode = `{
  "steps": [
    {
      "type": "highlight-node",
      "target": "c1",
      "duration": 1000,
      "description": "Initialize cluster centroid C₁"
    },
    {
      "type": "highlight-node",
      "target": "c2",
      "duration": 1000,
      "description": "Initialize cluster centroid C₂"
    },
    {
      "type": "highlight-node",
      "target": "c3",
      "duration": 1000,
      "description": "Initialize cluster centroid C₃"
    },
    {
      "type": "highlight-node",
      "target": "p1",
      "duration": 800,
      "description": "Consider data point P₁"
    },
    {
      "type": "highlight-connection",
      "target": "p1-c1",
      "duration": 1000,
      "description": "Assign P₁ to nearest centroid (C₁)"
    },
    {
      "type": "highlight-node",
      "target": "p2",
      "duration": 800,
      "description": "Consider data point P₂"
    },
    {
      "type": "highlight-connection",
      "target": "p2-c2",
      "duration": 1000,
      "description": "Assign P₂ to nearest centroid (C₂)"
    }
  ]
}`;

const linearRegressionCode = `{
  "steps": [
    {
      "type": "highlight-node",
      "target": "p1",
      "duration": 800,
      "description": "Data point P₁"
    },
    {
      "type": "highlight-node",
      "target": "p2",
      "duration": 800,
      "description": "Data point P₂"
    },
    {
      "type": "highlight-node",
      "target": "p3",
      "duration": 800,
      "description": "Data point P₃"
    },
    {
      "type": "update-value",
      "target": "regression-line",
      "duration": 1500,
      "description": "Fit regression line to minimize error"
    }
  ]
}`;

export const sampleNetworks = {
  'neural-network': {
    network: neuralNetwork,
    sampleCode: neuralNetworkCode,
  },
  'decision-tree': {
    network: decisionTree,
    sampleCode: decisionTreeCode,
  },
  'kmeans': {
    network: kMeans,
    sampleCode: kMeansCode,
  },
  'linear-regression': {
    network: linearRegression,
    sampleCode: linearRegressionCode,
  },
};