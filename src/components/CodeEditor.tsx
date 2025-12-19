import React from 'react';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { vs2015 } from 'react-syntax-highlighter/dist/esm/styles/hljs';

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({ code, onChange }) => {
  return (
    <div className="w-full h-[400px] rounded-lg overflow-hidden border border-gray-200">
      <div className="bg-gray-800 px-4 py-2 text-white text-sm font-medium">
        Animation Code
      </div>
      <div className="relative h-[calc(100%-40px)]">
        <textarea
          value={code}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 font-mono text-sm p-4 resize-none bg-transparent text-transparent caret-white z-10"
          spellCheck={false}
        />
        <SyntaxHighlighter
          language="javascript"
          style={vs2015}
          customStyle={{
            margin: 0,
            height: '100%',
            padding: '1rem',
            background: '#1e1e1e',
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}