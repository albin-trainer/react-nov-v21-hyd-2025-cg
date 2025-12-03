import { useEffect } from "react";
import { useState } from "react";
import HttpService from "../services/HttpService";
import Person from "./person";

function Customers(){
//Assume these data comes from the Back-End API .....
/*let persons=[
    {name:"Chandana", gender:"female", age:20,email:"chandana@cg.com", address:{doorNo:"A101",placeName:"Blr",pincode:12345} },
    {name:"Tisha",gender:"female", age:19,email:"tisha@cg.com", address:{doorNo:"B101",placeName:"Chatisgarh",pincode:712234}},
    {name:"Ashu",gender:"female", age:20,email:"ashu@cg.com", address:{doorNo:"C101",placeName:"Hyd",pincode:98643}},
    {name:"Koushal", gender:"male", age:22,email:"koushal@cg.com", address:{doorNo:"D101",placeName:"UP",pincode:56778}},
    {name:"Tushsar", gender:"male", age:22,email:"Tushsar@cg.com", address:{doorNo:"E101",placeName:"UP",pincode:56778}}
    
  ];*/
  let [persons,setPersons]=useState([]);
  let service= new HttpService();
  useEffect( ()=>{
     //fetch the data
    service.getAllCustomers().then( (res)=> {
    setPersons(res.data) ;
      console.log("rendered.......")
     } ).catch(err=>console.log(err))
     },[] );

  //useState hook to maintain state in the functional component
  let [searchText, setSearchText] = useState("");
 function search(event) {
    //event.target.value ==> text box value...
    setSearchText(event.target.value);
  };
 //returns a new array ....
  const filteredPersons = persons.filter(person =>
    person.name.toLowerCase().includes(searchText.toLowerCase())
  );
    return <>
        <h1>Customers</h1>
        <input type="text" onKeyUp={search}/>  
    <br></br>
      {
      /*  persons.map( p =>  <Person name={p.name} age={p.age}  email={p.email}  />)*/
      filteredPersons.map( p =>  <Person person={p}  />)
        }
    </>
}
export default Customers;