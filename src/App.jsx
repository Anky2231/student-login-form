import { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    course: '',
    section: '',
    year: '',
    mobile: '',
    gmail: ''
  });

  const [submittedData, setSubmittedData] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.course.trim()) newErrors.course = 'Course is required';
    if (!formData.section.trim()) newErrors.section = 'Section is required';
    if (!formData.year.trim()) newErrors.year = 'Year is required';
    if (!formData.mobile.match(/^\d{10}$/)) newErrors.mobile = 'Mobile must be 10 digits';
    if (!formData.gmail.match(/^[\w.-]+@[\w.-]+\.\w{2,}$/)) newErrors.gmail = 'Enter a valid Gmail';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    alert('Form submitted successfully!');
    setSubmittedData(formData);
    setErrors({});
  };

  return (
    <div className="container">
      <div className="card">
        <h2>🎓 Student Login</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" id="name" placeholder="Student Name" onChange={handleChange} />
          {errors.name && <p className="error">⚠️ {errors.name}</p>}

          <input type="text" id="course" placeholder="Course" onChange={handleChange} />
          {errors.course && <p className="error">⚠️ {errors.course}</p>}

          <input type="text" id="section" placeholder="Section" onChange={handleChange} />
          {errors.section && <p className="error">⚠️ {errors.section}</p>}

          <input type="text" id="year" placeholder="Year" onChange={handleChange} />
          {errors.year && <p className="error">⚠️ {errors.year}</p>}

          <input type="text" id="mobile" placeholder="Mobile Number" onChange={handleChange} />
          {errors.mobile && <p className="error">⚠️ {errors.mobile}</p>}

          <input type="email" id="gmail" placeholder="Gmail" onChange={handleChange} />
          {errors.gmail && <p className="error">⚠️ {errors.gmail}</p>}

          <button type="submit">Submit</button>
        </form>
      </div>

      {submittedData && (
        <div className="output">
          <h3>✅ Submitted Details</h3>
          <p><strong>Name:</strong> {submittedData.name}</p>
          <p><strong>Course:</strong> {submittedData.course}</p>
          <p><strong>Section:</strong> {submittedData.section}</p>
          <p><strong>Year:</strong> {submittedData.year}</p>
          <p><strong>Mobile:</strong> {submittedData.mobile}</p>
          <p><strong>Gmail:</strong> {submittedData.gmail}</p>
        </div>
      )}
    </div>
  );
}

export default App;