// import axios from "axios";

// export const customFetch=axios.create({
//     baseURL:"https://jobify-prod.herokuapp.com/api/v1/toolkit",

// });
// export default customFetch




import axios from "axios";

const customFetch=axios.create({
    baseURL:"https://jobify-prod.herokuapp.com/api/v1/toolkit",
    // headers:{
    //     Accept:"application/json"
    // }
})
export default customFetch
