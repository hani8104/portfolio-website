import { useState } from 'react';
import { Code2, Copy, Check } from 'lucide-react';
import { sounds } from '../../utils/SoundManager';

const CODE_FILES = [
  {
    id: 'about',
    filename: 'about-me.js',
    code: [
      '// A quick introduction',
      'const hani = {',
      '  name: "Hani Pathak",',
      '  basedIn: "Jaipur, India",',
      '  focus: ["Web apps", "Mobile apps", "APIs"],',
      '  stack: {',
      '    web: ["React", "Node.js", "MongoDB"],',
      '    mobile: ["Flutter", "Dart"],',
      '    backend: ["Node.js", "Express", "REST APIs"]',
      '  },',
      '  projects: ["RK Care", "Grocify", "Workout Tracker"]',
      '};',
      '',
      'export default hani;'
    ].join('\n')
  },
  {
    id: 'flutter',
    filename: 'hello.dart',
    code: [
      '// A simple Flutter screen',
      "import 'package:flutter/material.dart';",
      '',
      'class HelloScreen extends StatelessWidget {',
      '  const HelloScreen({super.key});',
      '',
      '  @override',
      '  Widget build(BuildContext context) {',
      '    return const Scaffold(',
      '      body: Center(',
      "        child: Text('Hi, I am Hani.'),",
      '      ),',
      '    );',
      '  }',
      '}'
    ].join('\n')
  },
  {
    id: 'node',
    filename: 'api.js',
    code: [
      '// An example Express API route',
      "import express from 'express';",
      '',
      'const router = express.Router();',
      '',
      "router.get('/projects', (req, res) => {",
      '  res.json({',
      '    developer: "Hani Pathak",',
      '    projects: ["RK Care", "Grocify", "Workout Tracker"]',
      '  });',
      '});',
      '',
      'export default router;'
    ].join('\n')
  }
];

const HeroCodeTerminal = () => {
  const [activeTab, setActiveTab] = useState('about');
  const [copyStatus, setCopyStatus] = useState('');
  const currentFile = CODE_FILES.find((file) => file.id === activeTab);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentFile.code);
      setCopyStatus('Copied');
    } catch {
      setCopyStatus('Copy unavailable');
    }
  };

  return (
    <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#080d16]/95 shadow-2xl">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono text-[11px] text-slate-400">a-few-lines-about-me</span>
        </div>
        <Code2 size={16} className="text-cyan-400" aria-hidden="true" />
      </div>
      <div role="group" aria-label="Code examples" className="flex overflow-x-auto border-b border-white/10 bg-black/30">
        {CODE_FILES.map((file) => (
          <button
            key={file.id}
            type="button"
            aria-pressed={activeTab === file.id}
            onClick={() => { setActiveTab(file.id); setCopyStatus(''); sounds.play('click'); }}
            className={'shrink-0 border-b-2 px-4 py-3 font-mono text-xs transition-colors ' + (activeTab === file.id ? 'border-cyan-400 bg-cyan-500/5 text-cyan-300' : 'border-transparent text-slate-500 hover:text-slate-200')}
          >
            {file.filename}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto px-4 py-5 sm:px-5">
        <pre className="min-h-[280px] font-mono text-xs leading-7 sm:text-sm" aria-label={currentFile.filename}>
          <code>
            {currentFile.code.split('\n').map((line, index) => (
              <span key={index} className="block">
                <span aria-hidden="true" className="mr-4 inline-block w-4 select-none text-right text-slate-600">{index + 1}</span>
                <span className={line.trim().startsWith('//') ? 'text-slate-500' : 'text-cyan-100/90'}>{line || ' '}</span>
              </span>
            ))}
          </code>
        </pre>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 font-mono text-[11px] text-slate-500">
        <span>{activeTab === 'about' ? 'A little context, in code.' : 'Code example'}</span>
        <button type="button" onClick={handleCopy} className="flex items-center gap-1.5 rounded-md px-2 py-1 text-slate-400 hover:text-cyan-300">
          {copyStatus === 'Copied' ? <Check size={12} /> : <Copy size={12} />}
          <span role="status">{copyStatus || 'Copy'}</span>
        </button>
      </div>
    </div>
  );
};

export default HeroCodeTerminal;
