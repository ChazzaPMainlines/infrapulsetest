
import React from 'react';
import { Project, UploadedFile, AnalysisStatus, UserTier } from '../types';
import { PillarCard } from './PillarCard';
import { RedFlagReport } from './RedFlagReport';
import { QueryEngine } from './QueryEngine';
import { BankabilityScorecard } from './BankabilityScorecard';

interface ProjectViewProps {
  project: Project;
  analysisStatus: AnalysisStatus;
  uploadedFiles: UploadedFile[];
  userTier: UserTier;
  onUpgrade: () => void;
}

export const ProjectView: React.FC<ProjectViewProps> = ({ project, userTier, onUpgrade }) => {
  const isInvestor = userTier === 'INVESTOR_PRO';

  return (
    <div className="mt-8">
      <div className="bg-brand-secondary p-6 rounded-lg mb-8 shadow-lg">
        <h2 className="text-2xl font-bold font-display text-white mb-2">{isInvestor ? `Project Teaser: ${project.name}` : project.name}</h2>
        <p className="text-brand-text-secondary">{project.description}</p>
      </div>

       <div className="mb-8">
        <BankabilityScorecard project={project} userTier={userTier} onUpgrade={onUpgrade} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Left Side: Pillars and Red Flags */}
        <div className="xl:col-span-2 space-y-8">
          <div>
            <h3 className="text-xl font-bold font-display text-white mb-4">7 Pillars of Due Diligence</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.pillars.map(pillar => (
                <PillarCard key={pillar.category} pillar={pillar} />
              ))}
            </div>
          </div>
          <div>
            <RedFlagReport redFlags={project.redFlags} userTier={userTier} onUpgrade={onUpgrade} />
          </div>
        </div>

        {/* Right Side: Query Engine */}
        <div className="xl:col-span-1">
           <QueryEngine project={project} userTier={userTier} />
        </div>
      </div>
    </div>
  );
};
