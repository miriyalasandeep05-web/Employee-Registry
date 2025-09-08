import axios from "axios";
import { useFormik } from "formik"
import { useNavigate } from "react-router-dom";
  import { ToastContainer, toast } from 'react-toastify';

const CreateEmployee = () => {
  let navigate=useNavigate()
  let formik =useFormik({
    initialValues:{
      name:"",
      designation:"",
      email:"",
      dob:"",
      phone:"",
      photo:""
    },
    onSubmit :(details,{resetForm})=>{
    //  console.log(details);
    axios.post("http://localhost:3000/employee",details)
     resetForm()
     toast.success("Employee Created Successfully 🥰")
     setTimeout(()=>{
      navigate("/")
     },4000)

    }
  })
  let handleImageChange=(e)=>{
    let file=e.target.files[0]
    if(file){
      let reader=new FileReader()
    reader.onload=()=>{
      formik.setFieldValue("photo",reader.result)
    }
      reader.readAsDataURL(file)
    }
    
  }
  let {name,designation,email,dob,phone,photo}=formik.values
  let {handleChange,handleSubmit}=formik
  return (
    <>
   <div id="form" > <form  onSubmit={handleSubmit}>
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
   <main id="create_main"></main>
    </>
  )
}

export default CreateEmployee