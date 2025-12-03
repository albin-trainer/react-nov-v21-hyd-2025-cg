import "./person.css"
import male from "../assets/male.jpeg";
import female from "../assets/female.jpeg";
import { Link } from "react-router-dom";
import HttpService from "../services/HttpService";
function Person(props){
  let service= new HttpService();
  let removePerson=()=>{
    alert("removing "+props.person.id);
    service.removeById(props.person.id).
    then(res=> alert("Removed ")).
    catch(err=>alert("some error"))
  }
    return <>
    <div class="card mycard">
  <div class="card-header">
   Customer Id :  {props.person.id}
    <i className="fas fa-trash-alt delIcon" onClick={removePerson}></i>
  </div>
  <div class="card-body">
    <h5 class="card-title">  {props.person.name}</h5>
    <p class="card-text">   {props.person.email}</p>
    <p class="card-text">   {props.person.age}</p>
    {/*  Conditional Rendering  */}
    { /* props.person.gender=="male" && <img src={male} width="100px" />  */ }
    { /*props.person.gender=="female" && <img src={female} width="100px"/> */}
    {  <img src={ props.person.gender=="male"?male:female}  width="100px" /> }
    <Link to={`../form/${props.person.id}`} class="btn btn-primary">
    <i class="fas fa-user-edit"></i>
    </Link>
  </div>
</div>
    </>
}
export default Person;