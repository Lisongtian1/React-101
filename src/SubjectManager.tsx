import { useState } from 'react';

type Subject = {
  name: string;
  grade: string;
};

const gradePoints: Record<string, number> = {
  'A': 4.0, 'B+': 3.5, 'B': 3.0,
  'C+': 2.5, 'C': 2.0, 'D+': 1.5,
  'D': 1.0, 'F': 0.0,
};

const SubjectManager = () => {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');

  const addSubject = () => {
    if (!name || !grade) return;
    setSubjects([...subjects, { name, grade }]);
    setName('');
    setGrade('');
  };

  const calculateGPA = () => {
    const validSubjects = subjects.filter(s => gradePoints[s.grade] !== undefined);
    const total = validSubjects.reduce((sum, s) => sum + gradePoints[s.grade], 0);
    return (total / validSubjects.length).toFixed(2);
  };

  return (
    <div>
      <h2>เพิ่มรายวิชา</h2>
      <input
        type="text"
        placeholder="ชื่อวิชา"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <select value={grade} onChange={(e) => setGrade(e.target.value)}>
        <option value="">--เกรด--</option>
        {Object.keys(gradePoints).map(g => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>
      <button onClick={addSubject}>เพิ่ม</button>

      <ul>
        {subjects.map((s, i) => (
          <li key={i} style={{ color: s.grade === 'F' ? 'red' : 'black' }}>
            {s.name} - {s.grade}
          </li>
        ))}
      </ul>

      <button onClick={calculateGPA}>คำนวณ GPA</button>
      <p>GPA: {calculateGPA()}</p>
    </div>
  );
};

export default SubjectManager;
