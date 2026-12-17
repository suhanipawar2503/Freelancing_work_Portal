import {useContext} from "react";
import {ApplicationContext} from "../context/ApplicationContext";

function Applications() {
  const {appliedJobs} = useContext(ApplicationContext);

  return(
    <main>
      <h1>My Applications</h1>
      {appliedJobs.length === 0? (<p>You haven't applied to any jobs yet.</p>) :
      (
        <>
        <p>You have applied to {appliedJobs.length} job(s)</p>
        <ul>
          {appliedJobs.map(JobId =>(
            <li key={JobId}>Job ID:{JobId}</li>
          ))}
        </ul>
        </>
      )}
    </main>
  );
}

export default Applications;