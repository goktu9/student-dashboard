// # MILESTONE 1 - Static Item Rendering
// # MILESTONE 3 - Conditional Rendering (Pass/Fail) and Delete Button
function StudentItem({ student, onDelete }) {
  // +++ Calculate the pass/fail status based on the grade.
  const passed = student.grade >= 60;

  // +++ Dynamically create the class string for the <li> element.
  // It will be "student-item student-pass" or "student-item student-fail".
  const liClassName = `student-item ${passed ? 'student-pass' : 'student-fail'}`;

  return (
    <li className={liClassName}>
      {/* +++ This div holds the student info (name, grade, status). */}
      <div>
        <span className="student-name">{student.name}</span>
        <span className="student-grade">{student.grade}</span>
        {/* +++ Conditionally render 'Pass' or 'Fail' text based on the 'passed' variable. */}
        <span className="student-status">
          {passed ? 'Pass' : 'Fail'}
        </span>
      </div>

      {/* +++ Delete button */}
      <button
        className="delete-btn"
        // +++ When clicked, call the 'onDelete' function (which came from App.jsx) with this item's ID.
        onClick={() => onDelete(student.id)}
      >
        Delete
      </button>
    </li>
  );
}

export default StudentItem;