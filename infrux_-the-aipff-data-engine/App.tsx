
import React, { useState, useCallback } from 'react';
import { Layout } from './components/Layout';
import { ProjectSelector } from './components/ProjectSelector';
import { ProjectView } from './components/ProjectView';
import { FileUpload } from './components/FileUpload';
import { PersonaSwitcher } from './components/PersonaSwitcher';
import { Project, UploadedFile, AnalysisStatus, UserTier } from './types';
import { MOCK_PROJECT_NEOM_H2, MOCK_PROJECT_CLAES } from './constants';
import { analyzeDocuments } from './services/geminiService';

const App: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([MOCK_PROJECT_NEOM_H2, MOCK_PROJECT_CLAES]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(MOCK_PROJECT_NEOM_H2.id);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [analysisStatus, setAnalysisStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [currentUserTier, setCurrentUserTier] = useState<UserTier>('DEVELOPER_FREE');
  
  const selectedProject = projects.find(p => p.id === selectedProjectId) || null;
  const isDeveloper = currentUserTier.startsWith('DEVELOPER');

  const handleFileUpload = useCallback(async (files: FileList) => {
    if (!selectedProject) return;

    setAnalysisStatus(AnalysisStatus.PROCESSING);
    const newUploadedFiles = Array.from(files).map(file => ({
      id: `${file.name}-${Date.now()}`,
      name: file.name,
      status: 'processing' as 'processing',
    }));
    setUploadedFiles(prev => [...prev, ...newUploadedFiles]);

    const analysisResult = await analyzeDocuments(files, selectedProject);
    
    setProjects(prevProjects => 
      prevProjects.map(p => p.id === selectedProjectId ? analysisResult : p)
    );

    setUploadedFiles(prev => prev.map(uf => {
      const isProcessed = newUploadedFiles.some(nf => nf.name === uf.name);
      return isProcessed ? { ...uf, status: 'complete' } : uf;
    }));
    setAnalysisStatus(AnalysisStatus.COMPLETE);

    setTimeout(() => {
        setAnalysisStatus(AnalysisStatus.IDLE);
    }, 2000);
  }, [selectedProject, selectedProjectId]);

  const handleUpgrade = () => {
    if (currentUserTier === 'DEVELOPER_FREE') {
      alert("Upgrading to Advisory Tier!\n\nYou now have access to the full Red Flag Report and can be introduced to our investor network. (This is a demo of the state change).");
      setCurrentUserTier('DEVELOPER_ADVISORY');
    }
  };


  return (
    <Layout>
      <div className="flex flex-col md:flex-row items-center justify-between mb-6 pb-4 border-b border-brand-secondary gap-4">
        <h1 className="text-2xl font-display font-bold text-white">Infrux Data Engine</h1>
        <div className="flex items-center gap-4">
          <PersonaSwitcher currentTier={currentUserTier} setTier={setCurrentUserTier} />
          <ProjectSelector 
            projects={projects} 
            selectedProjectId={selectedProjectId} 
            onSelectProject={setSelectedProjectId}
          />
        </div>
      </div>

      {isDeveloper && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-3">
            <FileUpload onFileUpload={handleFileUpload} status={analysisStatus} />
          </div>
        </div>
      )}
      
      {selectedProject ? (
        <ProjectView 
          project={selectedProject} 
          analysisStatus={analysisStatus} 
          uploadedFiles={uploadedFiles}
          userTier={currentUserTier}
          onUpgrade={handleUpgrade}
        />
      ) : (
        <div className="text-center py-20">
          <p className="text-brand-text-secondary">Please select a project to view its details.</p>
        </div>
      )}
    </Layout>
  );
};

export default App;
