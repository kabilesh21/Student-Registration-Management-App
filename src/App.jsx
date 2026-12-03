import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, RefreshCw, Users } from 'lucide-react';
import AttendanceSection from './components/AttendanceSection';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import DepartmentsSection from './components/DepartmentsSection';
import GradesSection from './components/GradesSection';
import Navbar from './components/Navbar';
import OverviewSection from './components/OverviewSection';
import RegistrySummaryCard from './components/RegistrySummaryCard';
import ReportsSection from './components/ReportsSection';
import ScheduleSection from './components/ScheduleSection';
import SearchFilterBar from './components/SearchFilterBar';
import StudentCard from './components/StudentCard';
import StudentDetailsModal from './components/StudentDetailsModal';
import StudentForm from './components/StudentForm';
import SubHeader from './components/SubHeader';
import {
  createStudent,
  deleteStudentById,
  fetchStudents,
  updateStudentById,
} from './services/studentApi';

export default function App() {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const nameInputRef = useRef(null);
  const formColumnRef = useRef(null);

  const loadStudents = useCallback(async (showSuccessToast = false) => {
    setIsLoading(true);
    setApiError('');
    try {
      const data = await fetchStudents();
      setStudents(data);
      if (showSuccessToast) {
        setToastMessage('Synced student records from TiDB Cloud.');
      }
    } catch (err) {
      setApiError(
        err.message || 'Could not reach the Student Management API server.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchStudents()
      .then((data) => {
        if (active) setStudents(data);
      })
      .catch((err) => {
        if (active) {
          setApiError(
            err.message || 'Could not reach the Student Management API server.',
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return students.filter((student) => {
      const matchesDept =
        selectedDepartment === 'All' || student.department === selectedDepartment;
      const matchesStatus =
        selectedStatus === 'All' || student.status === selectedStatus;
      const matchesQuery =
        !q ||
        student.fullName.toLowerCase().includes(q) ||
        student.studentId.toLowerCase().includes(q) ||
        student.email.toLowerCase().includes(q) ||
        student.department.toLowerCase().includes(q);

      return matchesDept && matchesStatus && matchesQuery;
    });
  }, [students, searchQuery, selectedDepartment, selectedStatus]);

  const goToRegisterForm = () => {
    setActiveTab('register');
    setTimeout(() => {
      formColumnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      nameInputRef.current?.focus();
    }, 60);
  };

  const handleStartRegister = () => {
    setEditingStudent(null);
    goToRegisterForm();
  };

  const handleSaveStudent = async (studentData) => {
    if (editingStudent) {
      const updated = await updateStudentById(editingStudent.id, studentData);
      setStudents((prev) =>
        prev.map((item) => (item.id === editingStudent.id ? updated : item)),
      );
      setToastMessage(`Updated profile for ${updated.fullName}.`);
      setEditingStudent(null);
      setActiveTab('students');
    } else {
      const created = await createStudent(studentData);
      setStudents((prev) => [created, ...prev]);
      setToastMessage(`Registered ${created.fullName} (${created.studentId}).`);
      setActiveTab('students');
    }
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    goToRegisterForm();
  };

  const handleConfirmDelete = async (studentId) => {
    try {
      const removed = await deleteStudentById(studentId);
      setStudents((prev) => prev.filter((s) => s.id !== studentId));
      if (editingStudent?.id === studentId) {
        setEditingStudent(null);
      }
      if (viewingStudent?.id === studentId) {
        setViewingStudent(null);
      }
      setDeleteTarget(null);
      if (removed) {
        setToastMessage(`Removed ${removed.fullName} from the registry.`);
      }
    } catch (err) {
      setDeleteTarget(null);
      setApiError(err.message || 'Failed to delete student.');
    }
  };

  const handleExploreDepartment = (dept) => {
    setSelectedDepartment(dept);
    setSelectedStatus('All');
    setSearchQuery('');
    setActiveTab('students');
  };

  return (
    <div className="app-shell">
      <div className="ambient-glow ambient-glow-left" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-right" aria-hidden="true" />

      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        totalStudents={students.length}
        onResetDemo={() => loadStudents(true)}
      />

      <main className="main-container">
        <SubHeader
          isEditing={Boolean(editingStudent)}
          onStartRegister={handleStartRegister}
          onCancelEdit={() => {
            setEditingStudent(null);
            setActiveTab('students');
          }}
        />

        {toastMessage && (
          <div className="toast-banner" role="status" aria-live="polite">
            <CheckCircle2 size={17} />
            <span>{toastMessage}</span>
          </div>
        )}

        {apiError && (
          <div className="glass-card empty-state" style={{ marginBottom: 18, padding: 20 }}>
            <AlertCircle size={24} color="#ef4444" />
            <p style={{ margin: '6px 0 10px' }}>{apiError}</p>
            <button
              type="button"
              className="btn-soft-pill"
              onClick={() => loadStudents(true)}
            >
              <RefreshCw size={14} />
              <span>Retry Connection</span>
            </button>
          </div>
        )}

        {activeTab === 'overview' && (
          <OverviewSection
            students={students}
            onSelectStudent={(student) => setViewingStudent(student)}
            onGoToStudents={() => setActiveTab('students')}
          />
        )}

        {activeTab === 'students' && (
          <div className="dashboard-grid">
            <div className="left-column">
              <RegistrySummaryCard
                students={students}
                onOpenOverview={() => setActiveTab('overview')}
              />
            </div>

            <section className="right-column" aria-label="Registered Students">
              <SearchFilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedDepartment={selectedDepartment}
                onDepartmentChange={setSelectedDepartment}
                selectedStatus={selectedStatus}
                onStatusChange={setSelectedStatus}
                filteredCount={filteredStudents.length}
                totalCount={students.length}
              />

              {isLoading ? (
                <div className="glass-card empty-state">
                  <div className="empty-icon-wrap" aria-hidden="true">
                    <RefreshCw size={26} />
                  </div>
                  <h3>Loading students from TiDB Cloud...</h3>
                  <p>Fetching the latest student records from your database.</p>
                </div>
              ) : filteredStudents.length === 0 ? (
                <div className="glass-card empty-state">
                  <div className="empty-icon-wrap" aria-hidden="true">
                    <Users size={28} />
                  </div>
                  <h3>No matching students found</h3>
                  <p>
                    {students.length === 0
                      ? 'Your student directory is currently empty. Switch to the Register tab to add your first student.'
                      : 'Try adjusting your search keywords, department filter, or status selection.'}
                  </p>
                  {students.length > 0 ? (
                    <button
                      type="button"
                      className="btn-soft-pill"
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedDepartment('All');
                        setSelectedStatus('All');
                      }}
                    >
                      Reset Search &amp; Filters
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn-mint-primary"
                      onClick={handleStartRegister}
                    >
                      Register First Student
                    </button>
                  )}
                </div>
              ) : (
                <div className="students-card-grid">
                  {filteredStudents.map((student) => (
                    <StudentCard
                      key={student.id}
                      student={student}
                      isEditing={editingStudent?.id === student.id}
                      onViewDetails={(item) => setViewingStudent(item)}
                      onEdit={handleEditStudent}
                      onDeleteRequest={(item) => setDeleteTarget(item)}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {activeTab === 'register' && (
          <div className="register-focus-layout" ref={formColumnRef}>
            <StudentForm
              key={editingStudent ? `edit-${editingStudent.id}` : `new-${students.length}`}
              editingStudent={editingStudent}
              existingStudents={students}
              onSaveStudent={handleSaveStudent}
              onCancelEdit={() => {
                setEditingStudent(null);
                setActiveTab('students');
              }}
              nameInputRef={nameInputRef}
            />
            <RegistrySummaryCard
              students={students}
              onOpenOverview={() => setActiveTab('overview')}
            />
          </div>
        )}

        {activeTab === 'attendance' && <AttendanceSection students={students} />}

        {activeTab === 'grades' && (
          <GradesSection
            students={students}
            onSelectStudent={(student) => setViewingStudent(student)}
          />
        )}

        {activeTab === 'departments' && (
          <DepartmentsSection
            students={students}
            onExploreDepartment={handleExploreDepartment}
          />
        )}

        {activeTab === 'schedule' && <ScheduleSection />}

        {activeTab === 'reports' && <ReportsSection students={students} />}
      </main>

      <StudentDetailsModal
        student={viewingStudent}
        onClose={() => setViewingStudent(null)}
        onEdit={handleEditStudent}
        onDeleteRequest={(item) => setDeleteTarget(item)}
      />

      <DeleteConfirmModal
        student={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
