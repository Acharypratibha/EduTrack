import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import './UserManagement.css'

const API_URL = 'http://localhost:5000/api/users'

const emptyForm = {
  name: '',
  email: '',
  password: '',
  role: 'Student',
  student_number: '',
  program: '',
  year: '',
  semester: '',
  department: '',
}

function UserManagement() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const initialRole = searchParams.get('role') || 'All'

  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [role, setRole] = useState(initialRole)
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const token = sessionStorage.getItem('token')

  async function fetchUsers() {
    try {
      setLoading(true)

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch users.')
      }

      setUsers(data)
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  function handleAdd() {
    setEditing(null)
    setForm({
      ...emptyForm,
      role: role === 'Teacher' ? 'Teacher' : 'Student',
    })
    setShowForm(true)
    setMessage('')
    setError('')
  }

  function handleEdit(user) {
    if (user.role === 'Admin') return

    setEditing(user)
    setForm({
      name: user.name,
      email: user.email,
      password: '',
      role: user.role,
      student_number: user.student_number ?? '',
      program: user.program ?? '',
      year: user.year ?? '',
      semester: user.semester ?? '',
      department: user.department ?? '',
    })
    setShowForm(true)
    setMessage('')
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')

    const payload = {
      name: form.name,
      email: form.email,
      role: form.role,
    }

    if (!editing) {
      payload.password = form.password
    }

    if (form.role === 'Student') {
      payload.student_number = form.student_number
      payload.program = form.program || null
      payload.year = form.year || null
      payload.semester = form.semester || null
    }

    if (form.role === 'Teacher') {
      payload.department = form.department || null
    }

    try {
      const response = await fetch(
        editing ? `${API_URL}/${editing.user_id}` : API_URL,
        {
          method: editing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Operation failed.')
      }

      setMessage(data.message)
      setShowForm(false)
      setEditing(null)
      setForm(emptyForm)
      await fetchUsers()
    } catch (error) {
      setError(error.message)
    }
  }

  async function handleDelete(user) {
    if (!window.confirm(`Delete ${user.name}?`)) return

    setError('')
    setMessage('')

    try {
      const response = await fetch(`${API_URL}/${user.user_id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete user.')
      }

      setMessage(data.message)
      await fetchUsers()
    } catch (error) {
      setError(error.message)
    }
  }

  const filteredUsers = users.filter((user) => {
    const matchesRole = role === 'All' || user.role === role

    const searchText = search.toLowerCase()

    const matchesSearch =
      user.name.toLowerCase().includes(searchText) ||
      user.email.toLowerCase().includes(searchText)

    return matchesRole && matchesSearch
  })

  return (
    <main className="user-management">
      <div className="users-container">

        <button
          className="back-button"
          onClick={() => navigate('/admin')}
        >
          ← Back to Dashboard
        </button>

        <div className="users-heading">
          <div>
            <p>ADMINISTRATION</p>
            <h1>User Management</h1>
            <span>Manage student and teacher accounts.</span>
          </div>

          <button className="primary-button" onClick={handleAdd}>
            + Add User
          </button>
        </div>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}

        {showForm && (
          <section className="user-form-panel">
            <h2>{editing ? 'Edit User' : 'Create New User'}</h2>

            <form onSubmit={handleSubmit}>
              <div className="user-form-grid">

                <label>
                  Full Name
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </label>

                {!editing && (
                  <>
                    <label>
                      Password
                      <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        required
                      />
                    </label>

                    <label>
                      Role
                      <select
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                      >
                        <option value="Student">Student</option>
                        <option value="Teacher">Teacher</option>
                      </select>
                    </label>
                  </>
                )}

                {form.role === 'Student' && (
                  <>
                    <label>
                      Student Number
                      <input
                        name="student_number"
                        value={form.student_number}
                        onChange={handleChange}
                        required
                      />
                    </label>

                    <label>
                      Program
                      <input
                        name="program"
                        value={form.program}
                        onChange={handleChange}
                      />
                    </label>

                    <label>
                      Year
                      <input
                        type="number"
                        name="year"
                        value={form.year}
                        onChange={handleChange}
                      />
                    </label>

                    <label>
                      Semester
                      <input
                        type="number"
                        name="semester"
                        value={form.semester}
                        onChange={handleChange}
                      />
                    </label>
                  </>
                )}

                {form.role === 'Teacher' && (
                  <label>
                    Department
                    <input
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                    />
                  </label>
                )}

              </div>

              <div className="user-form-actions">
                <button type="submit" className="primary-button">
                  {editing ? 'Save Changes' : 'Create User'}
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    setShowForm(false)
                    setError('')
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="users-list-panel">

          <div className="users-filters">
            <input
              type="search"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="All">All Roles</option>
              <option value="Student">Students</option>
              <option value="Teacher">Teachers</option>
              <option value="Admin">Admins</option>
            </select>
          </div>

          {loading ? (
            <p>Loading users...</p>
          ) : (
            <div className="users-table-wrapper">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Profile Details</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.user_id}>
                      <td>{user.user_id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>

                      <td>
                        {user.role === 'Student'
                          ? user.program || 'Not specified'
                          : user.role === 'Teacher'
                            ? user.department || 'Not specified'
                            : 'Admin Account'}
                      </td>

                      <td>
                        {user.role !== 'Admin' ? (
                          <div className="table-actions">
                            <button
                              className="edit-button"
                              onClick={() => handleEdit(user)}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-button"
                              onClick={() => handleDelete(user)}
                            >
                              Delete
                            </button>
                          </div>
                        ) : (
                          'Protected'
                        )}
                      </td>
                    </tr>
                  ))}

                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan="6">No users found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default UserManagement