import React from 'react';
import { motion } from 'framer-motion';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { NetworkStructure, AnimationStep } from '../types/animation';

interface NetworkVisualizerProps {
  network: NetworkStructure;
  steps: AnimationStep[];
  currentStep: number;
}

export const NetworkVisualizer: React.FC<NetworkVisualizerProps> = ({
  network,
  steps,
  currentStep
}) => {
  const nodeRadius = 30;
  const currentAnimation = steps[currentStep];

  const isNodeHighlighted = (nodeId: string) => 
    currentAnimation?.type === 'highlight-node' && currentAnimation.target === nodeId;

  const isConnectionHighlighted = (fromId: string, toId: string) =>
    currentAnimation?.type === 'highlight-connection' && 
    (currentAnimation.target === `${fromId}-${toId}` || currentAnimation.target.startsWith(`${fromId}-`));

  const getNodeColor = (node: NetworkStructure['nodes'][0], highlighted: boolean) => {
    if (highlighted) {
      switch (node.type) {
        case 'decision':
          return '#22c55e';
        case 'cluster':
          return '#f59e0b';
        case 'feature':
          return '#6366f1';
        default:
          return '#3b82f6';
      }
    }
    return '#fff';
  };

  const getNodeStrokeColor = (node: NetworkStructure['nodes'][0], highlighted: boolean) => {
    if (highlighted) {
      switch (node.type) {
        case 'decision':
          return '#16a34a';
        case 'cluster':
          return '#d97706';
        case 'feature':
          return '#4f46e5';
        default:
          return '#2563eb';
      }
    }
    return '#94a3b8';
  };

  const getConnectionColor = (connection: NetworkStructure['connections'][0], highlighted: boolean) => {
    if (highlighted) {
      switch (connection.type) {
        case 'decision':
          return '#22c55e';
        case 'cluster-assignment':
          return '#f59e0b';
        case 'data-flow':
          return '#6366f1';
        default:
          return '#3b82f6';
      }
    }
    return '#94a3b8';
  };

  if (network.type === 'kmeans') {
    const data = network.nodes.map(node => ({
      x: node.x,
      y: node.y,
      label: node.label,
      type: node.type,
      highlighted: isNodeHighlighted(node.id)
    }));

    return (
      <div className="w-full h-[600px] relative bg-gray-50 rounded-lg overflow-hidden">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid />
            <XAxis type="number" dataKey="x" />
            <YAxis type="number" dataKey="y" />
            <Tooltip 
              content={({ payload }) => {
                if (payload && payload.length > 0) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-white p-2 rounded shadow">
                      <p>{data.label}</p>
                      <p>X: {data.x}</p>
                      <p>Y: {data.y}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Scatter
              data={data}
              fill={(entry) => entry.type === 'cluster' ? '#f59e0b' : '#6366f1'}
              r={(entry) => entry.highlighted ? 10 : 6}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (network.type === 'linear-regression') {
    const data = network.nodes
      .filter(node => node.type === 'feature')
      .map(node => ({
        x: node.x,
        y: node.y,
        label: node.label,
        highlighted: isNodeHighlighted(node.id)
      }));

    const regressionLine = network.metadata?.regressionLine || [];

    return (
      <div className="w-full h-[600px] relative bg-gray-50 rounded-lg overflow-hidden">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid />
            <XAxis type="number" dataKey="x" domain={['dataMin', 'dataMax']} />
            <YAxis type="number" dataKey="y" domain={['dataMin', 'dataMax']} />
            <Tooltip />
            <Scatter
              data={data}
              fill="#6366f1"
              r={(entry) => entry.highlighted ? 10 : 6}
            />
            <Scatter
              data={regressionLine}
              line={{ stroke: '#3b82f6', strokeWidth: 2 }}
              shape={() => null}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div className="w-full h-[600px] relative bg-gray-50 rounded-lg overflow-hidden">
      <svg className="w-full h-full">
        {/* Connections */}
        {network.connections.map(({ from, to, type }) => {
          const fromNode = network.nodes.find(n => n.id === from)!;
          const toNode = network.nodes.find(n => n.id === to)!;
          const highlighted = isConnectionHighlighted(from, to);
          
          return (
            <motion.line
              key={`${from}-${to}`}
              x1={fromNode.x}
              y1={fromNode.y}
              x2={toNode.x}
              y2={toNode.y}
              stroke={getConnectionColor({ from, to, type }, highlighted)}
              strokeWidth={highlighted ? 3 : 1}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1 }}
            />
          );
        })}
        
        {/* Nodes */}
        {network.nodes.map((node) => {
          const highlighted = isNodeHighlighted(node.id);
          
          return (
            <motion.g key={node.id}>
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={nodeRadius}
                fill={getNodeColor(node, highlighted)}
                stroke={getNodeStrokeColor(node, highlighted)}
                strokeWidth={2}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
              <text
                x={node.x}
                y={node.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-sm font-medium"
                fill={highlighted ? '#fff' : '#1f2937'}
              >
                {node.label}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}