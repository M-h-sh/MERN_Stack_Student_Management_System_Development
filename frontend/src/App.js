import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { studentAPI } from './services/api';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingStudent, setEditingStudent] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await studentAPI.getAll();
      if (response.data.success) {
        setStudents(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching students:', error);
      toast.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateStudent = async (studentData) => {
    try {
      const response = await studentAPI.create(studentData);
      if (response.data.success) {
        setStudents([response.data.data, ...students]);
        setShowForm(false);
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const handleUpdateStudent = async (studentData) => {
    try {
      const response = await studentAPI.update(editingStudent._id, studentData);
      if (response.data.success) {
        setStudents(students.map(student => 
          student._id === editingStudent._id ? response.data.data : student
        ));
        setEditingStudent(null);
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const handleDeleteStudent = async (id) => {
    try {
      const response = await studentAPI.delete(id);
      if (response.data.success) {
        setStudents(students.filter(student => student._id !== id));
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const handleEditClick = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer position="top-right" autoClose={3000} />
      
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">
              Student Management System
            </h1>
            <button
              onClick={() => {
                setEditingStudent(null);
                setShowForm(!showForm);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              {showForm ? 'View Students' : 'Add Student'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            {showForm ? (
              <div className="mb-8">
                <StudentForm
                  student={editingStudent}
                  onSubmit={editingStudent ? handleUpdateStudent : handleCreateStudent}
                  onCancel={handleCancelEdit}
                />
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-2xl font-bold">Welcome!</h2>
                        <p className="mt-2 opacity-90">
                          Manage your student records efficiently. 
                          {students.length > 0 && ` You have ${students.length} student${students.length > 1 ? 's' : ''} registered.`}
                        </p>
                      </div>
                      <div className="bg-white/20 p-4 rounded-lg">
                        <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                
                <StudentList
                  students={students}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteStudent}
                  loading={loading}
                />
              </>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-sm">
            © 2024 Student Management System. Built with MERN Stack.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;