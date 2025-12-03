import axios from "axios";
class HttpService{
     getAllCustomers() {
        return axios.get("http://localhost:3001/customers");
    }  

    addNewCustomer(c){
        return axios.post("http://localhost:3001/customers",c)
    }

    searchById(id){
        return axios.get("http://localhost:3001/customers/"+id);
    }  
    removeById(id){
        return axios.delete("http://localhost:3001/customers/"+id);
    }

    updateCustomer(customer){
        return axios.put("http://localhost:3001/customers/"+customer.id,customer);
    }
}
export default HttpService;