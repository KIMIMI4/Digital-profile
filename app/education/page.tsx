import React, { FC } from 'react';

interface Education {
  school: string;
  degree: string;
  year: string;
  notes?: string;
}

const EducationPage: FC = () => {
  const education: Education[] = [
    { school: 'JARAMOGI OGINGA ODINGA UNIVERSITY OF SCIENCE AND TECHONOLOGY', degree: 'BSc Business information systems', year: '2022', notes: 'Focus: Web systems & HCI' },
    { school: 'Kisayani Boys high school', degree: 'KCSE', year: '2022' },
  ];

  return (
    <section>
      <div className="card">
        <div className="kicker">Education</div>
        <h2 className="card-title">Academic background</h2>
        <p className="muted">Formal training and certifications that shaped my craft.</p>
      </div>

      <div style={{marginTop:20}} className="grid grid-2">
        {education.map((e, i) => (
          <div key={i} className="card">
            <h3 style={{margin:0}}>{e.degree}</h3>
            <p className="muted" style={{margin:'6px 0 0 0'}}>{e.school} • {e.year}</p>
            {e.notes && <p className="muted" style={{marginTop:8}}>{e.notes}</p>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default EducationPage;
