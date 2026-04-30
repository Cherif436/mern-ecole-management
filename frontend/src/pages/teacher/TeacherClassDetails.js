import React, { Fragment, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getClassStudents } from '../../redux/sclassRelated/sclassHandle';
import { BlackButton, BlueButton } from '../../components/buttonStyles';
import { Box, Button, ButtonGroup, ClickAwayListener, Grow, MenuItem, MenuList, Paper, Popper, Typography } from '@mui/material';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import TableTemplate from '../../components/TableTemplate';

const TeacherClassDetails = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { sclassStudents, loading, error, getresponse } = useSelector((state) => state.sclass)

  const { currentUser } = useSelector((state) => state.user);
  const classID = currentUser.teachSclass?._id;
  const subjectID = currentUser.teachSubject?._id;

  useEffect(() => {
    dispatch(getClassStudents(classID));
  }, [dispatch, classID])

  if(error) {
    console.log(error);
  }

  const studentColumns = [
    { id: 'name', label: 'Name', minWidth: 170 },
    { id: 'rollNum', label: 'Roll Number', minWidth: 100 },
  ]

  const studentRows = sclassStudents.map((student) => {
    return {
      name: student.name,
      rollNum: student.rollNum,
      id: student._id,
    }
  })

  const StudentsButtonHaver = ({ row }) => {
    const options = ['Take Attendance', 'Provide Marks'];

    const [open, setOpen] = useState(false)
    const anchorRef = useRef(null)
    const [selectedIndex, setSelectedIndex] = useState(0)

    const handleClick = () => {
      console.info(`You clicked ${options[selectedIndex]}`);
      if (selectedIndex === 0) {
        handleAttendance();
      } else if (selectedIndex === 1) {
        handleMarks();
      }
    }

    const handleAttendance = () => {
      navigate(`/Teacher/class/student/attendance/${row.id}/${subjectID}`);
    }

    const handleMarks = () => {
      navigate(`/Teacher/class/student/marks/${row.id}/${subjectID}`)
    }

    const handleMenuItemClick = (event, index) => {
      setSelectedIndex(index);
      setOpen(false);
    }

    const handleToggle = () => {
      setOpen((prevOpen) => !prevOpen)
    }

    const handleClose = (event) => {
      if(anchorRef.current && anchorRef.current.contains(event.target)) {
        return;
      }

      setOpen(false);
    }

    return (
      <>
        <BlueButton variant='contained' onClick={() => { navigate("/Teacher/class/student/" + row.id) }}>View</BlueButton>
        <Fragment>
          <ButtonGroup variant='contained' ref={anchorRef} aria-label="split button">
            <Button onClick={handleClick}>{options[selectedIndex]}</Button>
            <BlackButton
              size="small"
              aria-controls={open ? 'split-button-menu' : undefined}
              aria-expanded={open ? 'true' : undefined}
              aria-label='select merge strategy'
              aria-haspopup="menu"
              onClick={handleToggle}
            >
              {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
            </BlackButton>
          </ButtonGroup>
          <Popper
            sx={{ zIndex: 1 }}
            open={open}
            anchorEl={anchorRef.current}
            role={undefined}
            transition
            disablePortal
          >
            {({ TransitionProps, placement }) => (
              <Grow {...TransitionProps} style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom'}}>
                <Paper>
                  <ClickAwayListener onClickAway={handleClose}>
                    <MenuList id="split-button-menu" autoFocusItem>
                      {options.map((option, index) => (
                        <MenuItem key={option} disabled={index === 2} selected={index === selectedIndex} onClick={(event) => handleMenuItemClick(event, index)}>
                          {option}
                        </MenuItem>
                      ))}
                    </MenuList>
                  </ClickAwayListener>
                </Paper>
              </Grow>
            )}
          </Popper>
        </Fragment>
      </>
    )
  }

  return (
    <>
      {loading ? (
        <div>loading...</div>
      ) : (
        <>
          <Typography variant="h4" align="center" gutterBottom>Class Details</Typography>
          {getresponse ? (
            <>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
                No Students Found
              </Box>
            </>
          ) : (
            <Paper sx={{ width: '100%', overflow: 'hidden' }}>
              <Typography variant="h5" gutterBottom>Students List: </Typography>

              {Array.isArray(sclassStudents) && sclassStudents.length > 0 && (
                <TableTemplate buttonHaver={StudentsButtonHaver} columns={studentColumns} rows={studentRows} />
              )}
            </Paper>
          )}
        </>
      )}
    </>
  )
}

export default TeacherClassDetails
