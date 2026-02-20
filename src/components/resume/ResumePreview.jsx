import React from 'react';

const ResumePreview = ({ resumeData }) => {
  return (
    <div className="p-6 bg-white overflow-y-auto font-times">
      <div className="max-w-4xl mx-auto bg-white">
        <section className="mb-4 p-6 text-center mt-4">
          <h1 className="text-xl font-bold text-black mb-4 uppercase">{resumeData.name}</h1>
          <div className="text-black text-sm">
            {resumeData.phone && <p>{resumeData.phone}</p>}
            {resumeData.email && <p>{resumeData.email}</p>}
            {resumeData.address && <p>{resumeData.address}</p>}
          </div>
        </section>
        {resumeData.objective && (
          <section className="mb-4 p-2">
            <h2 className="text-base font-bold text-black mb-2 uppercase border-b-2 border-gray-300 pb-1">Objective</h2>
            <p className="text-black leading-tight">{resumeData.objective}</p>
          </section>
        )}
        {resumeData.technicalSkills && (
          <section className="mb-4 p-2">
            <h2 className="text-base font-bold text-black mb-2 uppercase border-b-2 border-gray-300 pb-1">Technical Skills</h2>
            <div className="text-black leading-tight whitespace-pre-line">{resumeData.technicalSkills}</div>
          </section>
        )}
        {resumeData.personalSkills && (
          <section className="mb-4 p-2">
            <h2 className="text-base font-bold text-black mb-2 uppercase border-b-2 border-gray-300 pb-1">Personal Skills</h2>
            <div className="text-black leading-tight whitespace-pre-line">{resumeData.personalSkills}</div>
          </section>
        )}
        {resumeData.education && (
          <section className="mb-4 p-2">
            <h2 className="text-base font-bold text-black mb-2 uppercase border-b-2 border-gray-300 pb-1">Education</h2>
            <div className="text-black leading-tight whitespace-pre-line">{resumeData.education}</div>
          </section>
        )}
        {resumeData.achievements && (
          <section className="mb-4 p-2">
            <h2 className="text-base font-bold text-black mb-2 uppercase border-b-2 border-gray-300 pb-1">Achievements</h2>
            <div className="text-black leading-tight whitespace-pre-line">{resumeData.achievements}</div>
          </section>
        )}
        {resumeData.experience && (
          <section className="mb-4 p-2">
            <h2 className="text-base font-bold text-black mb-2 uppercase border-b-2 border-gray-300 pb-1">Work Experience</h2>
            <div className="text-black leading-tight whitespace-pre-line">{resumeData.experience}</div>
          </section>
        )}
        {resumeData.references && (
          <section className="p-2">
            <h2 className="text-base font-bold text-black mb-2 uppercase border-b-2 border-gray-300 pb-1">Reference</h2>
            <div className="text-black leading-tight whitespace-pre-line">{resumeData.references}</div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ResumePreview;