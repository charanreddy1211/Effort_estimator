// import React, { useState, useEffect} from 'react';
// import { useNavigate } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import './App.css';

// function EstimatePage() {
//   const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState('document');
//   const [file, setFile] = useState(null);
//   const [textInput, setTextInput] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [estimates, setEstimates] = useState(null);
//   const [persona, setPersona] = useState('tech');

//     // Reset estimates when switching tabs
//   useEffect(() => {
//     setEstimates(null);
//     setFile(null);
//     setTextInput('');
//   }, [activeTab]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
    
//     // Simulate API call
//     setTimeout(() => {
//       setEstimates([
//         {
//           task: "UI Development",
//           hours: 16,
//           justification: "4 screens, average 4 hrs each",
//           confidence: 0.85
//         },
//         {
//           task: "UX Design",
//           hours: 8,
//           justification: "Medium-complexity wireframes",
//           confidence: 0.78
//         },
//         {
//           task: "API Implementation",
//           hours: 20,
//           justification: "5 endpoints, moderate logic",
//           confidence: 0.82
//         },
//         {
//           task: "Unit Testing",
//           hours: 10,
//           justification: "Basic coverage for all APIs",
//           confidence: 0.75
//         },
//         {
//           task: "Deployment",
//           hours: 6,
//           justification: "Azure App Service or containerized app using AKS",
//           confidence: 0.88
//         }
//       ]);
//       setIsLoading(false);
//     }, 1500);
//   };

//   return (
//     <div className="estimate-page">
//       <div className="background-elements">
//         <div className="circle-accent-1"></div>
//         <div className="circle-accent-2"></div>
//       </div>

//       <div className="estimate-container">
//         {/* Header */}
//         <motion.div 
//           className="estimate-header"
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//         >
//           <button className="back-button" onClick={() => navigate('/')}>
//             ← Back
//           </button>
//           <h2 className="estimate-title">Generate Effort Estimate</h2>
//         </motion.div>

//         {/* Input Mode Tabs */}
//         <motion.div 
//           className="input-mode-tabs"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.2, duration: 0.5 }}
//         >
//           <button
//             className={`tab-button ${activeTab === 'document' ? 'active' : ''}`}
//             onClick={() => setActiveTab('document')}
//           >
//             Upload Document
//           </button>
//           <button
//             className={`tab-button ${activeTab === 'text' ? 'active' : ''}`}
//             onClick={() => setActiveTab('text')}
//           >
//             Enter Text
//           </button>
//         </motion.div>

//         {/* Form Container */}
//         <motion.div 
//           className="form-container"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.3, duration: 0.5 }}
//         >
//           <AnimatePresence mode="wait">
//             {activeTab === 'document' ? (
//               <motion.div
//                 key="document"
//                 initial={{ opacity: 0, x: -20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: 20 }}
//                 transition={{ duration: 0.3 }}
//                 className="input-section"
//               >
//                 <div className="file-upload-container">
//                   <input
//                     type="file"
//                     id="file-upload"
//                     accept=".pdf,.doc,.docx,.txt"
//                     onChange={(e) => setFile(e.target.files[0])}
//                     className="file-input"
//                   />
//                   <label htmlFor="file-upload" className="file-upload-label">
//                     <div className="upload-icon">
//                       <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//                         <path d="M7 10V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V10M12 16V10M5 14H19C20.1046 14 21 14.8954 21 16V18C21 19.1046 20.1046 20 19 20H5C3.89543 20 3 19.1046 3 18V16C3 14.8954 3.89543 14 5 14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//                       </svg>
//                     </div>
//                     <div className="upload-text">
//                       {file ? file.name : 'Drag & drop your file or click to browse'}
//                     </div>
//                     {file && (
//                       <button 
//                         type="button" 
//                         className="clear-file-button"
//                         onClick={() => setFile(null)}
//                       >
//                         ×
//                       </button>
//                     )}
//                   </label>
//                 </div>
//               </motion.div>
//             ) : (
//               <motion.div
//                 key="text"
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -20 }}
//                 transition={{ duration: 0.3 }}
//                 className="input-section"
//               >
//                 <textarea
//                   className="text-input"
//                   placeholder="Paste your requirements here..."
//                   value={textInput}
//                   onChange={(e) => setTextInput(e.target.value)}
//                   rows={8}
//                 />
//               </motion.div>
//             )}
//           </AnimatePresence>

//           {/* Cloud Provider Selection */}
//           <motion.div 
//             className="cloud-provider-section"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.4, duration: 0.5 }}
//           >
//             <h3 className="section-title">Deployment Target</h3>
//             <div className="cloud-provider-options">
//               {['Azure', 'AWS', 'GCP'].map((provider) => (
//                 <label key={provider} className="cloud-option">
//                   <input
//                     type="radio"
//                     name="cloud-provider"
//                     value={provider}
//                     defaultChecked={provider === 'Azure'}
//                   />
//                   <span className="custom-radio"></span>
//                   {provider}
//                 </label>
//               ))}
//             </div>
//           </motion.div>

//             {/* Persona Selection */}
//             <div className="persona-section">
//             <h3 className="section-title">Estimate As:</h3>
//             <div className="persona-buttons">
//                 <button
//                 className={`persona-btn ${persona === 'developer' ? 'active' : ''}`}
//                 onClick={() => setPersona('developer')}
//                 >
//                 Developer
//                 </button>
//                 <button
//                 className={`persona-btn ${persona === 'tech_lead' ? 'active' : ''}`}
//                 onClick={() => setPersona('tech_lead')}
//                 >
//                 Tech Lead
//                 </button>
//                 <button
//                 className={`persona-btn ${persona === 'pm' ? 'active' : ''}`}
//                 onClick={() => setPersona('pm')}
//                 >
//                 Project Manager
//                 </button>
//             </div>
//             </div>
          

//           {/* Submit Button */}
//           <motion.div
//             className="submit-button-container"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.5, duration: 0.5 }}
//           >
//             <button
//               type="submit"
//               className="submit-button"
//               onClick={handleSubmit}
//               disabled={isLoading || (!file && !textInput)}
//             >
//               {isLoading ? (
//                 <>
//                   <span className="spinner"></span>
//                   Processing...
//                 </>
//               ) : (
//                 'Generate Estimate'
//               )}
//             </button>
//           </motion.div>
          
//         </motion.div>

//         {/* Results Section */}
//         <AnimatePresence mode="wait">
//         {estimates && (
//         <motion.div
//             key={`results-${activeTab}`} // Unique key forces re-render
//             className="results-container"
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: 'auto' }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.3 }}
//         >
            
//             <h3 className="results-title">Estimation Results</h3>
            
//             <div className="table-wrapper">
//             <table className="estimates-table">
//                 <thead>
//                 <tr>
//                     <th>Task</th>
//                     <th>Estimated Hours</th>
//                     <th>Justification</th>
//                     <th>Confidence</th>
//                 </tr>
//                 </thead>
//                 <tbody>
//                 {estimates.map((item, index) => (
//                     <motion.tr
//                     key={index}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: index * 0.05, duration: 0.3 }}
//                     >
//                     <td>{item.task}</td>
//                     <td>{item.hours}</td>
//                     <td>{item.justification}</td>
//                     <td>
//                         <div className="confidence-container">
//                         <div className="confidence-bar" style={{ width: `${item.confidence * 100}%` }}>
//                             <span className="confidence-value">
//                             {Math.round(item.confidence * 100)}%
//                             </span>
//                         </div>
//                         </div>
//                     </td>
//                     </motion.tr>
//                 ))}
//                 </tbody>
//             </table>
//             </div>
//         </motion.div>
//         )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

// export default EstimatePage;


import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function EstimatePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('document');
  const [file, setFile] = useState(null);
  const [textInput, setTextInput] = useState('');
  const [cloudProvider, setCloudProvider] = useState('Azure');
  const [persona, setPersona] = useState('developer');
  const [isLoading, setIsLoading] = useState(false);
  const [estimates, setEstimates] = useState(null);
  const [error, setError] = useState(null);

  // Reset estimates when switching tabs
  useEffect(() => {
    setEstimates(null);
    setFile(null);
    setTextInput('');
    setError(null);
  }, [activeTab]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);
    
//     if (!file && !textInput) {
//       setError('Please upload a file or enter requirements');
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const formData = new FormData();
      
//       // Append file if exists
//       if (file) formData.append('requirementsFile', file);
      
//       // Append text if exists
//       if (textInput) formData.append('requirementsText', textInput);
      
//       // Append other form data
//       formData.append('cloudProvider', cloudProvider);
//       formData.append('persona', persona);

//       const response = await fetch('http://127.0.0.1:8000/estimate', {
//         method: 'POST',
//         body: formData
//       });

//       if (!response.ok) {
//         throw new Error(`API Error: ${response.status}`);
//       }

//       const data = await response.json();
//       setEstimates(data.estimates);

//     } catch (err) {
//       setError(err.message || 'Failed to get estimates');
//     } finally {
//       setIsLoading(false);
//     }
//   };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (!file && !textInput) {
            setError('Please upload a file or enter requirements');
            return;
        }

        setIsLoading(true);

        try {
            const formData = new FormData();

            if (file) formData.append('file', file); // updated key
            if (textInput) formData.append('text', textInput); // updated key
            formData.append('cloud_provider', cloudProvider); // updated key
            formData.append('persona', persona); // already correct

            const response = await fetch('http://127.0.0.1:8000/estimate', {
            method: 'POST',
            body: formData,
            });

            if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error || `API Error: ${response.status}`);
            }

            const data = await response.json();
            setEstimates(data.estimates || []);

        } catch (err) {
            setError(err.message || 'Failed to get estimates');
        } finally {
            setIsLoading(false);
        }
        };


  return (
    <div className="estimate-page">
      <div className="background-elements">
        <div className="circle-accent-1"></div>
        <div className="circle-accent-2"></div>
      </div>

      <div className="estimate-container">
        {/* Header */}
        <motion.div 
          className="estimate-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <button className="back-button" onClick={() => navigate('/')}>
            ← Back
          </button>
          <h2 className="estimate-title">Generate Effort Estimate</h2>
        </motion.div>

        {/* Input Mode Tabs */}
        <motion.div 
          className="input-mode-tabs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <button
            className={`tab-button ${activeTab === 'document' ? 'active' : ''}`}
            onClick={() => setActiveTab('document')}
          >
            Upload Document
          </button>
          <button
            className={`tab-button ${activeTab === 'text' ? 'active' : ''}`}
            onClick={() => setActiveTab('text')}
          >
            Enter Text
          </button>
        </motion.div>

        {/* Form Container */}
        <motion.div 
          className="form-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <AnimatePresence mode="wait">
            {activeTab === 'document' ? (
              <motion.div
                key="document"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="input-section"
              >
                <div className="file-upload-container">
                  <input
                    type="file"
                    id="file-upload"
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={(e) => setFile(e.target.files[0])}
                    className="file-input"
                  />
                  <label htmlFor="file-upload" className="file-upload-label">
                    <div className="upload-icon">
                      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 10V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V10M12 16V10M5 14H19C20.1046 14 21 14.8954 21 16V18C21 19.1046 20.1046 20 19 20H5C3.89543 20 3 19.1046 3 18V16C3 14.8954 3.89543 14 5 14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="upload-text">
                      {file ? file.name : 'Drag & drop your file or click to browse'}
                    </div>
                    {file && (
                      <button 
                        type="button" 
                        className="clear-file-button"
                        onClick={() => setFile(null)}
                      >
                        ×
                      </button>
                    )}
                  </label>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="text"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="input-section"
              >
                <textarea
                  className="text-input"
                  placeholder="Paste your requirements here..."
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  rows={8}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Cloud Provider Selection */}
          <motion.div 
            className="cloud-provider-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h3 className="section-title">Deployment Target</h3>
            <div className="cloud-provider-options">
              {['Azure', 'AWS', 'GCP'].map((provider) => (
                <label key={provider} className="cloud-option">
                  <input
                    type="radio"
                    name="cloud-provider"
                    value={provider}
                    checked={cloudProvider === provider}
                    onChange={() => setCloudProvider(provider)}
                  />
                  <span className="custom-radio"></span>
                  {provider}
                </label>
              ))}
            </div>
          </motion.div>

          {/* Persona Selection */}
          <motion.div
            className="persona-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h3 className="section-title">Estimate As</h3>
            <div className="persona-buttons">
              {[
                { id: 'developer', label: 'Developer' },
                { id: 'tech_lead', label: 'Tech Lead' },
                { id: 'pm', label: 'Project Manager' }
              ].map((role) => (
                <button
                  key={role.id}
                  className={`persona-btn ${persona === role.id ? 'active' : ''}`}
                  onClick={() => setPersona(role.id)}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            className="submit-button-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <button
              type="submit"
              className="submit-button"
              onClick={handleSubmit}
              disabled={isLoading || (!file && !textInput)}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Processing...
                </>
              ) : (
                'Generate Estimate'
              )}
            </button>
          </motion.div>

          {error && (
            <motion.div
              className="error-message"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {error}
            </motion.div>
          )}
        </motion.div>

        {/* Results Section */}
        <AnimatePresence>
          {estimates && (
            <motion.div
              key={`results-${activeTab}`}
              className="results-container"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="results-title">Estimation Results</h3>
              <div className="table-wrapper">
                <table className="estimates-table">
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>Estimated Hours</th>
                      <th>Justification</th>
                      <th>Confidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {estimates.map((item, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.3 }}
                      >
                        <td>{item.task}</td>
                        <td>{item.hours}</td>
                        <td>{item.justification}</td>
                        <td>
                          <div className="confidence-container">
                            <div className="confidence-bar" style={{ width: `${item.confidence * 100}%` }}>
                              <span className="confidence-value">
                                {Math.round(item.confidence * 100)}%
                              </span>
                            </div>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default EstimatePage;