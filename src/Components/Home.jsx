import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"


const Home = () => {
  let [details,setDetails]=useState(null)
    let navigate=useNavigate()
let fetchData=async ()=>{
  let {data}= await axios.get("http://localhost:3000/employee")
  setDetails(data)
}
  useEffect(()=>{
    fetchData()
  },[])
  let handleDelete=(id)=>{
   axios.delete(`http://localhost:3000/employee/${id}`)
   location.reload()
  }
  return (
   <section id="Home_page">
    <nav>
        <h1>Employee Registry</h1>
        <button onClick={()=>navigate("/create-employee")}>Create Employee</button>
    </nav>
    <main id="details">
      {details == null ? "Loading...." :details.map((employee)=>{
        return <article key={employee.id} id="art_id">
          <h1 id="home_name">{employee.name}</h1>
          <p id="home_email">{employee.email}</p>
          <p id="home_phone">+91 {employee.phone}</p>
          <p className="home_dob ">{employee.dob}</p>
          <h2 id="home_designation">{employee.designation}</h2>
          <img src={employee.photo} alt={employee.name} height="200" width="200" className="employee_photo"/>
          <button id="viewbtn" onClick={()=>{
            navigate(`/view-employee/${employee.id}`) }} className="view_btn">View</button>
          <button className="update_btn" onClick={()=>navigate(`/update-employee/${employee.id}`)}>Update</button>
          <button className="btn_delete" onClick={()=>handleDelete(employee.id)}>Delete</button>
        </article>
      })}
      
      </main>
   </section>
  )
}

export default Home