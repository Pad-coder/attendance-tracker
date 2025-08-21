import React,{useState} from 'react'
import './App.css'



function App() {
  let initialState = [
    {id: 1, name: 'Vijay', status: true},
    {id: 2, name: 'Ajith Kumar', status: false},
    {id: 3, name: 'Tom Cruise', status: true},
    {id: 4, name: 'Robert Downey Junior', status: false},
  ]
  const [students, setStudents] = useState(initialState);
  const [newName, setNewName] = useState('');

  const toggleAttendance = (index) => {
    
    const updated = [...students];
    updated[index].status = !updated[index].status;
    setStudents(updated);
  };
  const addStudent = () => {
    if (newName.trim() === '') {
      alert('Please enter a student name');
      return;
    };
    setStudents([...students, { id:students.length+1,name: newName, status: null }]);
    setNewName('');
  };

  const removeData = (index) => {
    const updated = [...students];
    updated.splice(index, 1);
    setStudents(updated);
  }

  return (
  <>
  <header>
    <h1 className='text-[50px] text-center bg-blue-100'>Attendance Tracker</h1>
  </header>
  <main className=''>
<div className="mb-4 flex justify-center items-center p-10 gap-4">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Enter student name"
          className="border p-2 rounded mr-2 ml-1"
        />
        <button
          onClick={addStudent}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Student
        </button>
        <span className='total'>Total: <strong>{students.length}</strong></span>
      </div>
   <h2 className=' text-2xl font-bold text-blue-500  '>Student List</h2>
    <ul>
        {students.map((student,index) => (
            <li key={index} className=' container mx-auto grid grid-cols-5 grid-cols items-center bg-gray-100 p-2 my-3 rounded-lg shadow-md'>
               <span className=' col-span-2'> {student.name} </span>
               <span >{student.status? "Present" : "Absent"}</span>
               <button onClick={() => toggleAttendance(index)}
              className={`px-4 py-1 md:py-2 w-[70px] md:w-[150px] rounded-lg text-center ${
                student.status ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
              }`}>{student.status?"Present":"Absent"} </button>
               <button onClick={() => removeData(index)}
              className={'px-4  py-1 md:py-2  w-[70px] md:w-[150px] rounded-lg  bg-red-500 text-center text-white'}>Remove</button>
                
            </li>
        ))} 
    </ul>
  </main>
  </>
    
  )
}

export default App