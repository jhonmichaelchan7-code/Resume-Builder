import React, { useState } from 'react';
import ResumeEditor from '../components/ResumeEditor';
import ResumePreview from '../components/ResumePreview';

const CreateResume = () => {
  const [resumeData, setResumeData] = useState({
    personalInfo: { name: '', email: '', phone: '', address: '' },
    experience: [],
    education: [],
  });

  const updateResumeData = (section, data) => {
    setResumeData(prev => ({ ...prev, [section]: data }));
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      <div className="w-1/2 p-8 border-r border-gray-200">
        <ResumeEditor resumeData={resumeData} updateResumeData={updateResumeData} />
      </div>
      <div className="w-1/2 p-8">
        <ResumePreview resumeData={resumeData} />
      </div>
    </div>
  );
};

export default CreateResume;