import { useState } from 'react';
import './styles/lab-styles.css';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import StudentControls from './components/StudentControls';

// # MILESTONE 1 - Initial static data
// +++ The initial list of students.
const initialStudents = [
  { id: 1, name: 'Ali', grade: 85 },
  { id: 2, name: 'Siti', grade: 72 },
  { id: 3, name: 'Rahim', grade: 55 },
];

function App() {
  // # MILESTONE 2 - Holding dynamic state
  // +++ State for the main student list. Changeable by user actions.
  const [students, setStudents] = useState(initialStudents);

  // # MILESTONE 4 - States for filtering and sorting
  // +++ State for the active filter (all / pass / fail).
  const [filterBy, setFilterBy] = useState('all');

  // +++ State for the search input text.
  const [searchQuery, setSearchQuery] = useState('');

  // +++ State for the sorting (high-low / low-high)
  const [sortBy, setSortBy] = useState('high-low');

  // # MILESTONE 2 - Add student logic
  // +++ Function to add a new student to the state without changing the original.
  const addStudent = (newStudent) => {
    setStudents((prevStudents) => [...prevStudents, newStudent]);
  };

  // # MILESTONE 3 - Delete student logic
  // +++ Function to delete a student by ID immutably, using filter.
  const deleteStudent = (id) => {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== id)
    );
  };

  // # MILESTONE 4 - Sort toggle logic
  // +++ Function to toggle the sorting direction between high-low and low-high.
  const toggleSort = () => {
    setSortBy((prevSort) =>
      prevSort === 'high-low' ? 'low-high' : 'high-low'
    );
  };

  // # MILESTONE 4 - Derived data (visibleStudents)
  // +++ Calculate the list of students to display based on all active states (filter, search and sort)
  const visibleStudents = students
    // +++ First, filter by pass/fail status.
    .filter((student) => {
      if (filterBy === 'pass') return student.grade >= 60;
      if (filterBy === 'fail') return student.grade < 60;
      return true; // +++ 'all' returns everyone.
    })
    // +++ Second, filter by the search query (case-insensitive).
    .filter((student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    // +++ Finally, sort the remaining list based on the 'sortBy' state.
    .sort((a, b) => {
      if (sortBy === 'high-low') {
        return b.grade - a.grade; // +++ High to low.
      } else {
        return a.grade - b.grade; // +++ Low to high.
      }
    });

  // # MILESTONE 3 & 4 - Conditional rendering logic
  // +++ This variable will hold the JSX content to be rendered for the list area.
  let studentContent;

  // +++ Case 1: The main list is completely empty.
  if (students.length === 0) {
    studentContent = (
      <p className="no-data">
        No students yet. Use the form above to add one.
      </p>
    );
    // +++ Case 2: The main list has items, but filters/search found 0 matches.
  } else if (visibleStudents.length === 0) {
    studentContent = (
      <p className="no-data">
        No students match with your criteria.
      </p>
    );
    // +++ Case 3: We have students to show. Render the StudentList component.
  } else {
    studentContent = (
      <StudentList students={visibleStudents} onDelete={deleteStudent} />
    );
  }

  return (
    <div className="app">
      <h1 className="header">Student Dashboard</h1>

      {/* // # MILESTONE 2 - Passing props to StudentForm */}
      {/* +++ Pass the 'addStudent' function and 'students' list (for duplicate check). */}
      <StudentForm onAdd={addStudent} students={students} />

      {/* // # MILESTONE 4 - Passing props to StudentControls */}
      {/* +++ Pass all filter/sort states and their updater functions down. */}
      <StudentControls
        filterBy={filterBy}
        onFilterChange={setFilterBy}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortToggle={toggleSort}
      />

      {/* +++ Render the content determined by our conditional logic. */}
      {studentContent}
    </div>
  );
}

export default App;