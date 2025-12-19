import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Brain, Trees as Tree, GitFork, TrendingUp } from 'lucide-react';
import { NetworkVisualizer } from './components/NetworkVisualizer';
import { CodeEditor } from './components/CodeEditor';
import { NetworkStructure, AnimationStep } from './types/animation';
import { sampleNetworks } from './data/sampleNetworks';

function App() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<keyof typeof sampleNetworks>('neural-network');
  const [code, setCode] = useState(sampleNetworks[selectedAlgorithm].sampleCode);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const parsedSteps: AnimationStep[] = React.useMemo(() => {
    try {
      return JSON.parse(code).steps;
    } catch {
      return [];
    }
  }, [code]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const reset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleAlgorithmChange = (algorithm: keyof typeof sampleNetworks) => {
    setSelectedAlgorithm(algorithm);
    setCode(sampleNetworks[algorithm].sampleCode);
    reset();
  };

  React.useEffect(() => {
    let timer: number;
    if (isPlaying && currentStep < parsedSteps.length - 1) {
      timer = window.setTimeout(() => {
        setCurrentStep(step => step + 1);
      }, parsedSteps[currentStep].duration || 1000);
    } else if (currentStep >= parsedSteps.length - 1) {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, parsedSteps]);

  const currentStepDescription = parsedSteps[currentStep]?.description;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                ML Algorithm Visualizer
              </h1>
              <p className="text-gray-600 mt-1">
                Interactive visualization platform for machine learning algorithms
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                <button
                  onClick={() => handleAlgorithmChange('neural-network')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md ${
                    selectedAlgorithm === 'neural-network'
                      ? 'bg-blue-100 text-blue-700'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <Brain size={20} />
                  Neural Network
                </button>
                <button
                  onClick={() => handleAlgorithmChange('decision-tree')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md ${
                    selectedAlgorithm === 'decision-tree'
                      ? 'bg-blue-100 text-blue-700'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <Tree size={20} />
                  Decision Tree
                </button>
                <button
                  onClick={() => handleAlgorithmChange('kmeans')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md ${
                    selectedAlgorithm === 'kmeans'
                      ? 'bg-blue-100 text-blue-700'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <GitFork size={20} />
                  K-Means
                </button>
                <button
                  onClick={() => handleAlgorithmChange('linear-regression')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md ${
                    selectedAlgorithm === 'linear-regression'
                      ? 'bg-blue-100 text-blue-700'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <TrendingUp size={20} />
                  Linear Regression
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={togglePlay}
                  className="p-2 rounded-full hover:bg-gray-100"
                >
                  {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                </button>
                <button
                  onClick={reset}
                  className="p-2 rounded-full hover:bg-gray-100"
                >
                  <RotateCcw size={24} />
                </button>
              </div>
            </div>
          </div>
          
          {currentStepDescription && (
            <div className="mb-4 p-3 bg-blue-50 text-blue-700 rounded-md">
              {currentStepDescription}
            </div>
          )}
          
          <NetworkVisualizer
            network={sampleNetworks[selectedAlgorithm].network}
            steps={parsedSteps}
            currentStep={currentStep}
          />
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm">
          <CodeEditor code={code} onChange={setCode} />
        </div>
      </div>
    </div>
  );
}

export default App;