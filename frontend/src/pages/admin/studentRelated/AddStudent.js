import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom';
import { getAllSclasses } from '../../../redux/sclassRelated/sclassHandle';
import { underControl } from '../../../redux/userRelated/userSlice';
import { registerUser } from '../../../redux/userRelated/userHandle';
import { CircularProgress } from '@mui/material';
import Popup from '../../../components/Popup';

const AddStudent = ({ situation }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const params = useParams();
  const userState = useSelector(state => state.user);
  const { status, currentUser, response, error } = userState;
  const { sclassesList } = useSelector((state) => state.sclass)

  const [name, setName] = useState('')
  const [rollNum, setRollNum] = useState('');
  const [password, setPassword] = useState('');
  const [className, setClassName] = useState('');
  const [sclassName, setSclassName] = useState('');

  const adminID = currentUser._id;
  const role = "Student";
  const attendance = [];

  useEffect(() => {
    if(situation === "Class") {
      setSclassName(params.id)
    }
  }, [params.id, situation])

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessge] = useState("");
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    dispatch(getAllSclasses(adminID, "Sclass"))
  }, [adminID, dispatch])

  const changeHandler = (event) => {
    if(event.target.value === "Select Class") {
      setClassName('Select Class')
      setSclassName('')
    } else {
      const selectedClass = sclassesList.find(
        (classItem) => classItem.sclassName === event.target.value
      )
      setClassName(selectedClass.sclassName);
      setSclassName(selectedClass._id);
    }
  }

  const fields = { name, rollNum, password, sclassName, adminID, role, attendance }

  const submitHandler = (event) => {
    event.preventDefault();
    if(sclassName === "") {
      setMessge("Please select a classname")
      setShowPopup(true);
    } else {
      setLoader(true)
      dispatch(registerUser(fields, role));
    }
  }

  useEffect(() => {
    if(status === 'added') {
      dispatch(underControl());
      navigate(-1);
    } else if(status === "failed") {
      setMessge(response);
      setShowPopup(true);
      setLoader(false);
    } else if(status === "error") {
      setMessge("Network Error");
      setShowPopup(true);
      setLoader(false);
    }
  }, [status, navigate, error, response, dispatch])

  return (
    <>
      <div className='register'>
        <form className='registerForm' onSubmit={submitHandler}>
          <span className="registerTitle">Add Student</span>
          <label>Name</label>
          <input className='registerInput' type='text' value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter student's name..." autoComplete='name' required />
          {
            situation === "Student" && (
              <>
                <label>Class</label>
                <select className='registerInput' value={className} onChange={changeHandler} required>
                  <option value='Select Class'>Select Class</option>
                  {sclassesList.map((classItem, index) => (
                    <option key={index} value={classItem.sclassName}>
                      {classItem.sclassName}
                    </option>
                  ))}
                </select>
              </>
            )
          }

          <label>Roll Number</label>
          <input className='registerInput' type='number' value={rollNum} onChange={(event) => setRollNum(event.target.value)} placeholder="Enter student's Roll Number..." required />

          <label>Password</label>
          <input className='registerInput' type='password' value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter student's password..." autoComplete='new-password' required />

          <button className='registerButton' type='submit' disabled={loader}>
            {loader ? (
              <CircularProgress size={24} color='inherit' />
            ) : (
              'Add'
            )}
          </button>
        </form>
      </div>
      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </>
  )
}

export default AddStudent
