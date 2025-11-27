
export const MOCK_PATIENTS = [
  {
    id: 'p1',
    name: 'Lavender Sauz',
    mrn: 'MRN-RGF0403804',
    dob: '11/03/1964', 
    age: 60,
    gender: 'M',
    time: '8:00 pm',
    duration: '30m',
    reason: 'Severe Headache',
    status: 'Checked In',
    noteStatus: 'Not Started',
    syncStatus: 'synced',
    room: 'Exam 1',
    provider: 'John Doe',
    insurance: 'Blue Cross Blue Shield PPO Premium',
    date: '12', // Simulating Day 12
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lavender',
    vitals: {
        'Body Height': '178 cm',
        'Body Weight': '185 lbs',
        'Systolic Blood Pressure': '140 mm hg',
        'Diastolic Blood Pressure': '80 mm hg',
        'Blood Glucose Level': '120 mg/dl',
        'Temperature': '98.1 °F',
        'Heart Rate': '93 bp/m',
    },
    lastVisit: '11/03/23',
    coverage: {
        plan: 'Blue Cross Blue Shield PPO Premium',
        id: 'MB001234',
        copay: '$30',
        group: 'GRP001'
    }
  },
  {
    id: 'p2',
    name: 'Michael Chen',
    mrn: 'MRN-HYT9920101',
    dob: '08/22/1975',
    age: 48,
    gender: 'M',
    time: '9:30 pm',
    duration: '15m',
    reason: 'Hypertension',
    status: 'Checked Out',
    noteStatus: 'Completed',
    syncStatus: 'synced',
    room: 'Exam 3',
    provider: 'John Doe',
    insurance: 'Aetna Select',
    date: '12', // Simulating Day 12
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    vitals: {
        'Body Height': '180 cm',
        'Body Weight': '190 lbs',
        'Systolic Blood Pressure': '125 mm hg',
        'Diastolic Blood Pressure': '82 mm hg',
        'Blood Glucose Level': '95 mg/dl',
        'Temperature': '98.4 °F',
        'Heart Rate': '72 bp/m',
    },
    lastVisit: '01/15/24',
    coverage: {
        plan: 'Aetna HMO',
        id: 'AE998877',
        copay: '$45',
        group: 'GRP992'
    }
  },
  {
    id: 'p3',
    name: 'Sarah Wilson',
    mrn: 'MRN-KLM1102933',
    dob: '11/05/1955',
    age: 68,
    gender: 'F',
    time: '10:15 am',
    duration: '45m',
    reason: 'Annual Physical',
    status: 'In Progress',
    noteStatus: 'In Progress',
    syncStatus: 'pending',
    room: 'Exam 2',
    provider: 'John Doe',
    insurance: 'Medicare Part B',
    date: '13', // Simulating Day 13
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    vitals: {
        'Body Height': '162 cm',
        'Body Weight': '140 lbs',
        'Systolic Blood Pressure': '128 mm hg',
        'Diastolic Blood Pressure': '82 mm hg',
        'Blood Glucose Level': '105 mg/dl',
        'Temperature': '98.6 °F',
        'Heart Rate': '68 bp/m',
    },
    lastVisit: '04/24/23',
    coverage: {
        plan: 'Medicare',
        id: 'MC112233',
        copay: '$0',
        group: 'N/A'
    }
  }
];

export const MOCK_TRANSCRIPT = [
  { speaker: 0, text: "Good morning. Can you tell me more about this headache?" },
  { speaker: 1, text: "It started about three days ago after the accident." },
];

export const MOCK_HISTORY = [
    {
        id: 'h1',
        patient: 'Lavender Sauz',
        mrn: 'MRN-RGF0403804',
        dob: '11/03/1964',
        date: 'Fri Apr 4',
        status: 'In Progress',
        syncStatus: 'pending',
        billingStatus: 'missing',
        notePreview: "The patient reports a severe headache..."
    }
];

export const MOCK_SOAP_STREAM = ``;
export const MOCK_EVIDENCE = [];
export const MOCK_BILLING = { icd10: [], cpt: [] };
