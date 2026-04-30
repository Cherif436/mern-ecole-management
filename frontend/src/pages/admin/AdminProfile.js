import React from 'react'
import { useSelector } from 'react-redux'

const AdminProfile = () => {
  const { currentUser } = useSelector(state => state.user)

  return (
    <div style={{ padding: '25px' }}>
      Name: {currentUser.name}
      <br />
      Email: {currentUser.email}
      <br />
      School: {currentUser.schoolName}
      <br />
    </div>
  )
}

export default AdminProfile
