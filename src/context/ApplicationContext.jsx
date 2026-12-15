
import { createContext, useReducer } from "react";

// 1. Create Context
export const ApplicationContext = createContext();

//2. Reducer Function
function applicationReducer(state, action){
  switch(action.type){

    case "APPLY_JOB":
      //add the job ID to applications
      return [...state, action.payload];

      case "WITHDRAW_JOB":
        //remove the job ID from applications
        return state.filter(id => id!== action.payload);

        default:
          return state;

  }
}

function ApplicationProvider({ children }) {

    // 3. Manage Application satate using useReducer

    const [appliedJobs, dispatch] = useReducer(applicationReducer, []);

    // 4 function to : Apply or Withdraw job
    function handleApply(jobId) {

        if (appliedJobs.includes(jobId)) {

            //dispatch withdraw action
            dispatch({
              type:"WITHDRAW_JOB",
              payload: jobId
            });

        } else {

           //dispatch apply action
           dispatch({
            type: "APPLY_JOB",
            payload: jobId
           });

        }
    }

    return (
        // 5. share a state and function through context
        <ApplicationContext.Provider
            value={{ appliedJobs, handleApply }}
        >
            {children}
        </ApplicationContext.Provider>
    );
}

export default ApplicationProvider;
