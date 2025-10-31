import { useState } from 'react';

// # MILESTONE 2 - Controlled component for adding students
// +++ The form receives 'onAdd' (function) and 'students' (for validation) as props.
function StudentForm({ onAdd, students }) {
  // +++ Internal state for the form inputs.
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');

  // +++ Internal state for validation error messages.
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    // +++ Prevent the default form submission (which causes a page reload).
    e.preventDefault();

    // +++ Clear any previous errors on a new submit.
    setError(null);

    // --- Start Validation ---
    const gradeNum = Number(grade);

    // +++ Validation 1: Check for empty name.
    if (name.trim() === '') {
      setError('Student name cannot be empty.');
      return; // +++ Stop the function execution.
    }

    // +++ Validation 2: Check for valid grade range (0-100).
    if (isNaN(gradeNum) || gradeNum < 0 || gradeNum > 100) {
      setError('Grade must be a number between 0 and 100.');
      return; // +++ Stop the function execution.
    }

    // +++ Validation 3: Check for duplicate names (case-insensitive).
    const isDuplicate = students.some(
      (student) => student.name.toLowerCase() === name.trim().toLowerCase()
    );

    if (isDuplicate) {
      setError(`A student with the name "${name.trim()}" already exists.`);
      return; // +++ Stop the execution.
    }
    // --- End Validation ---

    // +++ If all validation passes, call the 'onAdd' function from App.jsx.
    onAdd({
      id: Date.now(), // +++ Use a simple timestamp as a unique ID.
      name: name.trim(),
      grade: gradeNum,
    });

    // +++ Clear the form inputs after successful submission.
    setName('');
    setGrade('');
  };

  return (
    // +++ Bind the 'handleSubmit' function to the form's 'onSubmit' event.
    <form className="student-form" onSubmit={handleSubmit}>
      {/* +++ This is a "controlled input". Its value is tied to the 'name' state. */}
      <input
        className="input"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {/* +++ This is also a "controlled input" for the grade. */}
      <input
        className="input input-grade"
        placeholder="Grade"
        type="number"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />

      <button type="submit" className="btn">
        Add Student
      </button>

      {/* +++ Conditionally render the error message if the 'error' state is not null. */}
      {error && <p className="form-error">{error}</p>}
    </form>
  );
}

export default StudentForm;