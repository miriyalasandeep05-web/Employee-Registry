import axios from "axios"
import { useFormik } from "formik"
import { useEffect } from "react"
import { useNavigate,useParams } from "react-router-dom"
import { ToastContainer,toast } from "react-toastify"



const UpdateEmployee = () => {
  let navigate=useNavigate()
let {id}=useParams()
let formik=useFormik({
  initialValues:{
    name:"",
    email:"",
    phone:"",
    dob:"",
    designation:"",
    photo:""
  },
  onSubmit:(details,{resetForm})=>{
  //  console.log(details);
  axios.put(`http://localhost:3000/employee/${id}`,details)
  resetForm()
  toast.success("Updted Employee Successfully")
   setTimeout(()=>{
    navigate("/")
   },4000)
  }
})
let handleImageChange=(e)=>{
  let file =e.target.files[0]
  if(file){
    let reader=new FileReader()
    reader.onload=()=>{
      formik.setFieldValue("photo",reader.result)
    }
    reader.readAsDataURL(file)
  }
}

  
let fetchData=async()=>{
  let {data}=await axios.get(`http://localhost:3000/employee/${id}`)
  formik.setValues(data)

}
useEffect(()=>{
  fetchData()
},[])

let {name,email,phone,dob,designation}=formik.values
let {handleChange,handleSubmit}=formik
  return (
       <div id="form" className="form-container">
        {/* <h2 className="form-title">Update Employee</h2> */}
         <form  onSubmit={handleSubmit} className="employee-form">
      <label htmlFor="name" > NAME:</label>
      <br />
      <input type="text" name="name" id="name" placeholder="Enter your name" value={name} onChange={handleChange}/>
      <br />
      
      <label htmlFor="email" id="col">Email:</label>
      <br />
      <input type="email" name="email" id="email" placeholder="Enter your email" value={email} onChange={handleChange} className="input"/>
      <br />
      <label htmlFor="phone">PHONE:</label>
      <br />
      <input type="tel" name="phone" id="phone" placeholder="Enter your phone no." value={phone} onChange={handleChange} className="input"/>
      <br />
      <label htmlFor="dob">DOB:</label>
      <br />
      <input type="date" name="dob" id="dob" value={dob} onChange={handleChange} className="input"/>
      <br />
      
      <label htmlFor="designation">DESIGNATION:</label>
      <br />
      <input type="text" name="designation" id="designation" placeholder="Enter your designation" value={designation} onChange={handleChange} className="input"/>
      <br />
      <label htmlFor="photo">photo:</label>
      <br />
      <input type="file" name="photo" id="photo"  onChange={handleImageChange} className="input"/>
      <br/><br/>
      <input type="submit" className="submit_btn"/>
      <br /><br />
         <button onClick={()=>navigate("/")} className="home_btn">Go to Home</button>
      <ToastContainer/>
    </form>
    <br />
  </div>
  )
}

export default UpdateEmployee