import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"


const ViewEmployee = () => {
   let {id}=useParams()
  let [employee,setEmployee]=useState(null)
  let fetchData =async ()=>{
    let {data}= await axios.get(`http://localhost:3000/employee/${id}`)
    setEmployee(data);
  }
    useEffect(()=>{
      fetchData()
    },[])
    
  
  return (
    <div >
      {employee==null ?"Loading....": 
        <article className="view_page">
        <h2 id="view_name">{employee.name}</h2>
          <p id="view_email">{employee.email}</p>
           <p id="view_phone">📞+91-{employee.phone}</p>
          <p className="view_dob ">📅{employee.dob}</p>
          <h2 id="view_designation">{employee.designation}</h2>
          <img src={employee.photo} alt={employee.name} height="200" width="200" className="view_employee_photo"/>
      </article>}
    </div>
  )
}

export default ViewEmployee