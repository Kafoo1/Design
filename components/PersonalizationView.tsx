
import React, { useState } from 'react';
import { Clipboard, ChevronDown, Save, Check } from 'lucide-react';

const PersonalizationView: React.FC = () => {
  const [noteFormat, setNoteFormat] = useState('SOAP');
  const [specialtyBias, setSpecialtyBias] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
      setIsSaving(true);
      setTimeout(() => setIsSaving(false), 1500);
  };

  const formatOptions = [
    { id: 'SOAP', label: 'SOAP Format', desc: 'Subjective, Objective, Assessment, Plan (Primary Care, FM, IM)' },
    { id: 'ASOAP', label: 'ASOAP Format', desc: 'Assessment, Subjective, Objective, Plan (Emergency Medicine)' },
    { id: 'APSO', label: 'APSO Format', desc: 'Assessment, Plan, Subjective, Objective (Academic/Hospitalist)' },
    { id: 'SOAPCR', label: 'SOAPCR Format', desc: 'SOAP + Coding/Revenue (Private Practice)' },
    { id: 'SOAPIE', label: 'SOAPIE/R Format', desc: 'Implementation, Evaluation/Revision (Nursing/Inpatient)' },
    { id: 'Specialty', label: 'Acute Stroke / Trauma', desc: 'Specialized timeline fields (Neuro, Ortho)' },
  ];

  const specialtyOptions = [
    { 
        id: 'derm', 
        label: 'Dermatology (Skin/Lesions)', 
        trigger: 'bias="dermatology"',
        desc: 'Focus intensely on Morphology: Size, Color, Border, Texture, Distribution. Ignores general systems unless abnormalities stated.' 
    },
    { 
        id: 'ortho', 
        label: 'Orthopedics (Joints/Motion)', 
        trigger: 'bias="orthopedics"',
        desc: 'Prioritizes Laterality (Left/Right) and Function: ROM, Strength, Stability, Gait. Never miss a "Left vs Right" distinction.' 
    },
    { 
        id: 'wound', 
        label: 'Wound Care (Ulcers/Dimensions)', 
        trigger: 'bias="wound_care"',
        desc: 'Focus on Wound Dimensions (LxWxD), Bed condition (Granulation/Slough), Drainage, and Peri-wound.' 
    },
    { 
        id: 'cardio', 
        label: 'Cardiology (Heart/Edema)', 
        trigger: 'bias="cardiology"',
        desc: 'Focus on Hemodynamics: Murmurs, Edema, JVD, Breath Sounds. Links meds to diagnoses.' 
    },
    { 
        id: 'psych', 
        label: 'Psychiatry (Mental Status/Safety)', 
        trigger: 'bias="psychiatry"',
        desc: 'Focus on MSE: Affect, Mood, Speech, Thoughts. Explicitly documents Safety Risk (Suicidal/Homicidal).' 
    },
    { 
        id: 'pain', 
        label: 'Pain Management (Injection/Levels)', 
        trigger: 'bias="pain_mgmt"',
        desc: 'Focus on Pain Compliance: Scores, functional limits, medication contract compliance.' 
    },
    { 
        id: 'primary', 
        label: 'Primary Care (General/Chronic)', 
        trigger: 'bias="primary"',
        desc: 'Standard comprehensive review of systems and chronic disease management.' 
    }
  ];

  const selectedSpecialty = specialtyOptions.find(opt => opt.id === specialtyBias);

  return (
    <div className="flex flex-col h-full bg-[#000000] text-[#ECECEC] font-sans">
      
      {/* Header */}
      <div className="px-8 pt-8 pb-4 border-b border-[#333]">
        <h1 className="text-xl font-bold mb-6">Personalization Studio</h1>
        <div className="flex gap-8">
            <button 
                className="pb-2 text-sm font-medium border-b-2 border-white text-white transition-colors"
            >
                Global
            </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl">
              
              {/* Left Column: Settings */}
              <div className="space-y-8 pb-20">
                  
                  <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-3 pl-1">Global Settings</h3>

                  {/* Note Structure Format */}
                  <div className="bg-[#121212] border border-[#333] rounded-xl p-5">
                      <h2 className="text-sm font-bold text-gray-200 mb-1">Note Structure Format</h2>
                      <p className="text-xs text-gray-500 mb-4">Select your preferred clinical note structure</p>
                      
                      <div className="space-y-3">
                          {formatOptions.map((opt) => (
                              <label 
                                key={opt.id}
                                className={`
                                    flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all
                                    ${noteFormat === opt.id ? 'bg-white/5 border-white/30' : 'bg-transparent border-[#333] hover:border-[#555]'}
                                `}
                                onClick={() => setNoteFormat(opt.id)}
                              >
                                  <div className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center ${noteFormat === opt.id ? 'border-white' : 'border-gray-600'}`}>
                                      {noteFormat === opt.id && <div className="w-2 h-2 bg-white rounded-full" />}
                                  </div>
                                  <div>
                                      <div className="text-sm font-medium text-gray-200">{opt.label}</div>
                                      <div className="text-xs text-gray-500">{opt.desc}</div>
                                  </div>
                              </label>
                          ))}
                      </div>
                  </div>

                  {/* Specialty Bias */}
                  <div className="bg-[#121212] border border-[#333] rounded-xl p-5">
                      <div className="flex items-center gap-2 mb-1">
                          <h2 className="text-sm font-bold text-gray-200">3. SPECIALTY BIAS (AI Focus)</h2>
                      </div>
                      <p className="text-xs text-gray-500 mb-4">Prevents the "Generalist Problem" by adjusting AI attention to specific systems.</p>
                      
                      <div className="relative mb-4">
                          <select 
                             value={specialtyBias}
                             onChange={(e) => setSpecialtyBias(e.target.value)}
                             className="w-full appearance-none bg-[#0a0a0a] border border-[#333] text-gray-200 rounded-lg pl-4 pr-10 py-3 text-sm focus:outline-none focus:border-white/30 transition-colors"
                          >
                              <option value="" disabled>Please Select...</option>
                              {specialtyOptions.map(opt => (
                                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                              ))}
                          </select>
                          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
                      </div>

                      {/* Dynamic Description Box */}
                      <div className={`
                          rounded-lg p-4 text-xs leading-relaxed border transition-all duration-300
                          ${specialtyBias 
                             ? 'bg-blue-900/10 border-blue-900/30 text-blue-200' 
                             : 'bg-transparent border-transparent text-gray-600'}
                      `}>
                          {selectedSpecialty ? (
                              <>
                                <div className="font-mono text-[10px] opacity-70 mb-2 uppercase tracking-widest">{selectedSpecialty.trigger}</div>
                                <div className="font-medium">{selectedSpecialty.desc}</div>
                              </>
                          ) : (
                              <span className="italic">Select a specialty to see how it changes the AI behavior.</span>
                          )}
                      </div>
                  </div>

                  {/* SAVE BUTTON */}
                  <div className="flex justify-start pt-4">
                      <button 
                        onClick={handleSave}
                        className={`
                            flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300
                            ${isSaving 
                                ? 'bg-green-600 text-white shadow-lg scale-105' 
                                : 'bg-[#DA7756] hover:bg-[#c66a4b] text-white shadow-md'}
                        `}
                      >
                          {isSaving ? <Check size={18} /> : <Save size={18} />}
                          {isSaving ? 'Saved Successfully' : 'Save Changes'}
                      </button>
                  </div>

              </div>

              {/* Right Column: Example Note */}
              <div>
                  <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-3 pl-1">Example Note Preview</h3>
                  <div className="bg-[#121212] border border-[#333] rounded-xl p-6 h-[600px] overflow-hidden flex flex-col relative">
                      
                      {/* Scrollable Content */}
                      <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-6">
                        {noteFormat === 'SOAP' && (
                            <>
                                <div>
                                    <div className="text-sm font-bold text-gray-200 mb-2">Subjective (S)</div>
                                    <div className="text-xs text-gray-400 space-y-2 leading-relaxed">
                                        <p><span className="text-gray-500">Patient Details:</span> [Age]-year-old [Gender], [Reason for imaging study]</p>
                                        <p><span className="text-gray-500">History of Present Illness:</span></p>
                                        <ul className="list-disc pl-4 space-y-1">
                                            <li>The patient did not mention any other symptoms or concerns besides the headache.</li>
                                            <li>The patient did not provide information on the duration, intensity, or triggering factors.</li>
                                            <li>The patient expressed concern about insurance coverage.</li>
                                        </ul>
                                    </div>
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-gray-200 mb-2">Objective (O)</div>
                                    <div className="text-xs text-gray-400 leading-relaxed">
                                        <ul className="list-disc pl-4 space-y-1">
                                            {specialtyBias === 'derm' ? (
                                                <li className="text-blue-300 bg-blue-900/10 p-1 rounded">2cm erythematous, scaly plaque noted on the left extensor forearm. Borders are irregular. No drainage or crusting.</li>
                                            ) : specialtyBias === 'ortho' ? (
                                                <li className="text-blue-300 bg-blue-900/10 p-1 rounded">Left Knee: ROM 0-120 degrees. Lachman negative. Anterior Drawer negative. Gait is antalgic favoring the right side.</li>
                                            ) : (
                                                <li>The physician plans to conduct a history and physical examination to determine the cause of the patient's headache. No objective findings were reported in the dialogue.</li>
                                            )}
                                        </ul>
                                    </div>
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-gray-200 mb-2">Assessment (A)</div>
                                    <div className="text-xs text-gray-400 leading-relaxed">
                                        <ul className="list-disc pl-4 space-y-1">
                                            <li>The physician has not yet made an assessment. The physician plans to conduct a history and physical examination to better understand the patient's condition.</li>
                                        </ul>
                                    </div>
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-gray-200 mb-2">Plan (P)</div>
                                    <div className="text-xs text-gray-400 leading-relaxed">
                                        <ul className="list-disc pl-4 space-y-1">
                                            <li>The physician has not yet made an assessment. The physician plans to conduct a history</li>
                                            <li>The physician has not yet made an assessment.</li>
                                        </ul>
                                    </div>
                                </div>
                            </>
                        )}
                         {noteFormat !== 'SOAP' && (
                             <div className="flex flex-col items-center justify-center h-full text-gray-500 text-xs italic">
                                 Preview for {noteFormat} format would appear here based on the selected structure.
                             </div>
                         )}
                      </div>

                      {/* Scroll Bar Visual (Mock) */}
                      <div className="absolute right-1 top-10 bottom-10 w-1 bg-[#222] rounded-full">
                          <div className="h-1/3 w-full bg-[#444] rounded-full"></div>
                      </div>

                  </div>
                  
                  {/* Paste Custom Format Button */}
                  <div className="mt-4 flex justify-end">
                      <button className="flex items-center gap-2 px-4 py-2.5 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-[#333] text-gray-300 rounded-xl transition-all text-xs font-medium group">
                          <Clipboard size={14} className="text-[#DA7756] group-hover:text-[#ff8f6b]" />
                          Paste Custom Format
                      </button>
                  </div>

              </div>

          </div>
      </div>

    </div>
  );
};

export default PersonalizationView;
