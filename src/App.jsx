import { useState, useRef, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Header from './components/Header';
import Footer from './components/Footer';
import ResumeEditor from './components/resume/ResumeEditor';
import ResumePreview from './components/resume/ResumePreview';
import html2pdf from 'html2pdf.js';
import './index.css'

function App() {
  const [resumeData, setResumeData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    objective: '',
    experience: '',
    education: '',
    technicalSkills: '',
    personalSkills: '',
    achievements: '',
    references: ''
  });

  const [savedResumes, setSavedResumes] = useState([]);
  const [currentResumeId, setCurrentResumeId] = useState(null);
  const [saveStatus, setSaveStatus] = useState('');
  const [showLoadModal, setShowLoadModal] = useState(false);

  const targetRef = useRef();

  // Load saved resumes from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('myResumes');
    if (saved) {
      setSavedResumes(JSON.parse(saved));
    }
  }, []);

  // Save resume to localStorage
  const handleSaveResume = () => {
    const resumeName = resumeData.name || 'Untitled Resume';
    const newResume = {
      id: currentResumeId || uuidv4(),
      name: resumeName,
      data: resumeData,
      updatedAt: new Date().toISOString()
    };

    let updatedResumes;
    if (currentResumeId) {
      updatedResumes = savedResumes.map(r => 
        r.id === currentResumeId ? newResume : r
      );
    } else {
      updatedResumes = [...savedResumes, newResume];
      setCurrentResumeId(newResume.id);
    }

    setSavedResumes(updatedResumes);
    localStorage.setItem('myResumes', JSON.stringify(updatedResumes));
    setSaveStatus('Saved!');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  // Load a saved resume
  const handleLoadResume = (resume) => {
    setResumeData(resume.data);
    setCurrentResumeId(resume.id);
    setShowLoadModal(false);
    setSaveStatus('Loaded!');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  // Delete a saved resume
  const handleDeleteResume = (id) => {
    const updatedResumes = savedResumes.filter(r => r.id !== id);
    setSavedResumes(updatedResumes);
    localStorage.setItem('myResumes', JSON.stringify(updatedResumes));
    if (currentResumeId === id) {
      setCurrentResumeId(null);
      setResumeData({
        name: '', email: '', phone: '', address: '',
        objective: '', experience: '', education: '',
        technicalSkills: '', personalSkills: '',
        achievements: '', references: ''
      });
    }
  };

  // Create new resume
  const handleNewResume = () => {
    setCurrentResumeId(null);
    setResumeData({
      name: '', email: '', phone: '', address: '',
      objective: '', experience: '', education: '',
      technicalSkills: '', personalSkills: '',
      achievements: '', references: ''
    });
    setSaveStatus('');
  };

  const handleExportPdf = () => {
    const opt = {
      margin: [0.25, 0.25, 0.5, 0.25],
      filename: 'resume.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: 'css' }
    };
    html2pdf().set(opt).from(targetRef.current).save();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      {/* Action Bar */}
      <div className="bg-white border-b px-4 py-2 flex justify-between items-center">
        <div className="flex gap-2">
          <button 
            onClick={handleNewResume}
            className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 text-sm"
          >
            + New
          </button>
          <button 
            onClick={handleSaveResume}
            className="px-3 py-1.5 bg-green-500 text-white rounded hover:bg-green-600 text-sm"
          >
            Save{saveStatus && ` (${saveStatus})`}
          </button>
          <button 
            onClick={() => setShowLoadModal(true)}
            className="px-3 py-1.5 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
          >
            Load
          </button>
        </div>
        <button onClick={handleExportPdf} className="px-4 py-1.5 bg-red-500 text-white rounded hover:bg-red-600 text-sm">
          Export PDF
        </button>
      </div>

      <div className="flex flex-1 flex-col md:flex-row">
        <div className="w-full md:w-1/2 p-4 border-r border-gray-200 flex flex-col">
          <div className="mb-2 text-sm font-semibold text-gray-500 uppercase tracking-wide">Editor</div>
          <div className="flex-1 overflow-y-auto">
            <ResumeEditor resumeData={resumeData} setResumeData={setResumeData} />
          </div>
        </div>
        <div className="w-full md:w-1/2 p-4">
          <div className="mb-2 text-sm font-semibold text-gray-500 uppercase tracking-wide">Preview</div>
          <div ref={targetRef} className="bg-white shadow-lg rounded">
            <ResumePreview resumeData={resumeData} />
          </div>
        </div>
      </div>

      {/* Load Modal */}
      {showLoadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">My Saved Resumes</h2>
              <button onClick={() => setShowLoadModal(false)} className="text-gray-500 hover:text-gray-700">X</button>
            </div>
            {savedResumes.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No saved resumes yet.</p>
            ) : (
              <div className="space-y-3">
                {savedResumes.map(resume => (
                  <div key={resume.id} className="border rounded-lg p-3 flex justify-between items-center hover:bg-gray-50">
                    <div className="flex-1 cursor-pointer" onClick={() => handleLoadResume(resume)}>
                      <div className="font-medium">{resume.name}</div>
                      <div className="text-sm text-gray-500">
                        Last updated: {new Date(resume.updatedAt).toLocaleDateString()}
                      </div>
                    </div>
                    <button onClick={() => handleDeleteResume(resume.id)} className="ml-2 px-2 py-1 text-red-500 hover:bg-red-50 rounded text-sm">
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App
