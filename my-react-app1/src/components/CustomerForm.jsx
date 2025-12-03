import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import HttpService from "../services/HttpService";

function CustomerForm(){
    const [customer, setCustomer] = useState(  {
        id: "",
        name: "",
        gender: "",
        age: "",
        email: "",
        address: {
          doorNo: "",
          placeName: "",
          pincode: ""
        }
      });
      let [formHeading,setFormHeading]=useState("Add Customer")
   //  let arr={id:4,name:"abcd"}
      //let {id}=arr; //Destructiring
      //let {name}=arr
      let {id}  =  useParams();

      let service= new HttpService();
      useEffect( ()=>{
        if(id>0){
          setFormHeading("Update Customer")
          service.searchById(id).then(res=> setCustomer(res.data)
            )
        }
      },[]);
      console.log(id);
      const [errors, setErrors] = useState({});

      let navigate=useNavigate();
      let goBack=()=>{
        navigate("/customers")
      }

      const validate = () => {
        let tempErrors = {};
      
        if (!customer.id) tempErrors.id = "ID is required";
        if (!customer.name) tempErrors.name = "Name is required";
        if (!customer.gender) tempErrors.gender = "Gender is required";
      
        if (!customer.age) {
          tempErrors.age = "Age is required";
        } else if (customer.age < 1 || customer.age > 120) {
          tempErrors.age = "Age must be between 1 and 120";
        }
      
        if (!customer.email) {
          tempErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
          tempErrors.email = "Invalid email format";
        }
      
        if (!customer.address.doorNo)
          tempErrors.doorNo = "Door No is required";
      
        if (!customer.address.placeName)
          tempErrors.placeName = "Place Name is required";
      alert(customer.address.pincode)

        if (!customer.address.pincode) {
          tempErrors.pincode = "Pincode is required";
        } else if (customer.address.pincode.toString().length !== 6) {
          tempErrors.pincode = "Pincode must be 6 digits";
        }
      
        setErrors(tempErrors);
      
        return Object.keys(tempErrors).length === 0;
      };
      
      let idHandler= (evt)=>{
        setCustomer( {...customer, id:evt.target.value})
      }
      let nameHandler=(evt)=>{
          setCustomer({...customer,name:evt.target.value})
      }

      let ageHandler=(evt)=>{
        setCustomer({...customer,age:evt.target.value})
    }
    let genderHandler=(evt)=>{
        setCustomer({...customer,gender:evt.target.value})
    }

    let emailHandler=(evt)=>{
        setCustomer({...customer,email:evt.target.value})
    }
     ///other fields of customer ...

      ////for address obj in Customer
      let doorNoHandler= (evt)=>{
        setCustomer(  {...customer,
            address: {...customer.address, doorNo: evt.target.value}})
      }

      let placeNameHandler= (evt)=>{
        setCustomer(  {...customer,
            address: {...customer.address, placeName: evt.target.value}})
      }

      let pinCodeHandler= (evt)=>{
        setCustomer(  {...customer,
            address: {...customer.address, pincode: evt.target.value}})
      }

      //other fields of address
    let  handleSubmit= (evt)=>{
        //in default when button clicked the page gets refresh
        //to avoid refreshing the page preventDefault() 
        evt.preventDefault();       
        console.log(customer);
        if (!validate()) {
          return; 
        }
      if(id==0)
        service.addNewCustomer(customer).then(res=>alert("customer Added "));
      else if(id>0)
        service.updateCustomer(customer).then(res=>alert("customer Added "));
      }
    return <>
      <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow">
            <div className="card-header bg-primary text-white text-center">
              <h4>{formHeading}</h4>
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label for="cid">ID</label>
                  <input
                    type="text"
                    name="id"
                    id="cid"
                    className="form-control"  value={customer.id}
                    onChange={idHandler}
                  />
                </div>
                {errors.id && <small className="text-danger">{errors.id}</small>}

                <div className="mb-3">
                  <label for ="cname">Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control" id="cname" value={customer.name}
                    onChange={nameHandler}
                  />
                </div>
                {errors.name && <small className="text-danger">{errors.name}</small>}


                <div className="mb-3">
                  <label for="gender">Gender</label>
                  <select
                    name="gender" id="gender"
                    className="form-select" value={customer.gender}
                    onChange={genderHandler}
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                {errors.gender && <small className="text-danger">{errors.gender}</small>}

                <div className="mb-3">
                  <label for="age" >Age</label>
                  <input
                    type="number"
                    name="age" id="age"
                    className="form-control" value={customer.age}
                    onChange={ageHandler}
                  />
                </div>
                {errors.age && <small className="text-danger">{errors.age}</small>}

                <div className="mb-3">
                  <label for="email">Email</label>
                  <input
                    type="text"
                    name="email" id="email"
                    className="form-control" value={customer.email}
                    onChange={emailHandler}
                  />
                </div>
                {errors.email && <small className="text-danger">{errors.email}</small>}

                <hr />
                <h5 className="text-primary">Address</h5>

                <div className="mb-3">
                  <label for="doorno">Door No</label>
                  <input
                    type="text"
                    name="doorNo" id="doorno"
                    className="form-control" value={customer.address.doorNo}
                    onChange={doorNoHandler}
                  />
                </div>
                {errors.doorNo && <small className="text-danger">{errors.doorNo}</small>}

                <div className="mb-3">
                  <label for="placename">Place Name</label>
                  <input
                    type="text"
                    name="placeName" id="placename"
                    className="form-control" value={customer.address.placeName}
                    onChange={placeNameHandler}
                  />
                </div>
                {errors.placeName && <small className="text-danger">{errors.placeName}</small>}


                <div className="mb-3">
                  <label for="pincode">Pincode</label>
                  <input
                    type="text"
                    name="pincode" id="pincode"
                    className="form-control" value={customer.address.pincode}
                    onChange={pinCodeHandler}
                  />
                  {errors.pincode && <small className="text-danger">{errors.pincode}</small>}

                </div>

                <button className="btn btn-success w-50  me-2">
                  Save Customer
                </button>
                <button  className="btn btn-success w-40" 
                 type="button" onClick={goBack}>Back</button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
    </>
}

export default CustomerForm;