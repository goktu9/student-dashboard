import StudentItem from './StudentItem';

// # MILESTONE 1 - Static List Rendering
// # MILESTONE 3 - Propagating 'onDelete'
// +++ This component receives the list of students (already filtered and sorted) to display.
function StudentList({ students, onDelete }) {
  // +++ Note: The "empty list" logic was moved to App.jsx. This component is now simpler.
  return (
    <ul className="student-list">
      {/* +++ Map over the 'students' array to create a 'StudentItem' for each one. */}
      {students.map((student) => (
        // # MILESTONE 5 - Using unique keys
        <StudentItem
          key={student.id} // +++ 'key' is essential for React list performance and identity.
          student={student}
          onDelete={onDelete} // +++ Pass the 'onDelete' function down to the StudentItem.
        />
      ))}
    </ul>
  );
}

export default StudentList;