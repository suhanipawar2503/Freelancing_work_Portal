import { useState , useRef, useEffect, useContext } from "react";
import JobCard from "../components/JobCard";
import VisitTimer from "../components/VisitTimer";

import {ApplicationContext} from "../context/ApplicationContext";


function Home() {

    //Access shared application data from context API
    const {appliedJobs, handleApply} = useContext(ApplicationContext);

    //store jobs recieved from backend
    const [jobs, setJobs] = useState ([]);

    //Track API loading status
    const [loading, setLoading] = useState(true);

    //Store API error messages
    const[error, setError] = useState("");



    //state controlled form fields
    const [title , setTitle] = useState("");
    const [company , setCompany] = useState("");
    const [budget ,  setBudget] = useState("");
    const [skills , setSkills] = useState("");
    const [description , setDescription] = useState("");
    const [deadline , setDeadline] = useState("");


    //control whether the timer component is displayed
    const[showTimer , setShowTimer] = useState(true);

    //Ref for the uncontrolled form field
    const additionalNotesRef = useRef(null);


//create a ref to access the job title input dom element 
    const titleInputRef = useRef(null);


    useEffect(()=>{
        async function fetchJobs(){
            try{
                setLoading(true);
                setError("");

                const response = await fetch("http://localhost:5000/jobs");
                
                if(!response.ok){
                    throw new Error("Failed to Fetch Jobs");
                }

                const data = await response.json();
                setJobs(data);
            }
            catch(error){
                setError(error.message);
            }
            finally{
                setLoading(false);
            }
        }

        fetchJobs();
    },[]);



    // State stored in the parent component
    // It stores the IDs of jobs that the freelancer has applied to



    useEffect(

        ()=>{
            const count=appliedJobs.length;
            if(count===0){
                document.title="Freelancing Work Portal";
            }else{
                document.title=`${count} Application${count>1?"s":""}| Freelancing Work Portal`;
            }
        },
        [appliedJobs.length]

    );


    

    // Handle the form submission 
    async function handleSubmit(event){
        // Prevent the default form submission behavior
        event.preventDefault();

        //Read the uncontrolled input using ref
        const additionalNotes= additionalNotesRef.current.value;

        //create a new job object
        const newJob={

            title:title,
            company:company,
            budget:`₹${budget}`,
            skills:skills,
            description:description,
            deadline:deadline,
            additionalNotes:additionalNotes

        };

        try{
            setError("");

            //POST API : send new job to backend

            const response = await fetch("http://localhost:5000/jobs", {
                method:"POST",
                headers:{
                    "Content-Type" : "application/json"
                },
                body:JSON.stringify(newJob)
            });

            if(!response.ok){
                throw new Error("Failed to Post Job");
            }

            //Get the saved job returned by backend

            const savedJob = await response.json();

            // Update React state with the saved job

            setJobs(previousJobs => [...previousJobs, savedJob]);

            //clear the form fields after submission
        setTitle("");
        setCompany("");
        setBudget("");
        setSkills("");
        setDescription("");
        setDeadline("");

        // clear the uncontrolled input field
        additionalNotesRef.current.value="";

        }catch(error){
            setError(error.message);

        }    

    }

    function handleFocusTitle()
    {
         titleInputRef.current.focus();
    }


    return (
        <main>

            <h1>Find Freelance Work</h1>

            <p>
                Discover projects posted by startups and clients.
            </p>
            {/*Component Lifecycle and cleanup Example */}
            <button 
            type="button"
            onClick={()=>setShowTimer(previous=> !previous)}
            >
                {showTimer ? "Hide Visit Timer" : "Show Visit Timer"}
            </button>

            {showTimer && <VisitTimer/>}

            {/* Form to add new job */}
            <h2>Post a New Job</h2>
            <button type ="button" onClick={handleFocusTitle}>Focus Job title</button>
            
            <form onSubmit={handleSubmit}>

                

                {/* Controlled component 1 */}
                <div>
                    <label>Job Title:</label>
                    <input
                    type="text"
                    placeholder="Enter job title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}

                    ref={titleInputRef}
                    required
                    />
                </div>

                {/* Controlled component 2 */}
                <div>
                    <label>Company Name:</label>
                    <input
                    type="text"
                    placeholder="Enter company name"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    required
                    />
                </div>

                {/* Controlled component 3 */}
                <div>
                    <label>Budget:</label>
                    <input
                    type="number"
                    placeholder="Enter budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    required
                    />
                </div>

                {/* Controlled component 4 */}
                <div>
                    <label>Skills Required:</label>
                    <input
                    type="text"
                    placeholder="Enter required skills"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    required
                    />
                </div>

                {/* Controlled component 5 */}
                <div>
                    <label>Job Description:</label>
                    <textarea
                    placeholder="Enter job description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    />
                </div>

                {/* Controlled component 6 */}
                <div>
                    <label>Deadline:</label>
                    <input
                    type="text"
                    placeholder="Enter deadline"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    required
                    />
                </div>

                {/* Uncontrolled component 7 */}
                <div>
                    <label>Additional Notes:</label>    
                    <textarea
                    placeholder="Enter any additional notes"
                    ref={additionalNotesRef}
                    />
                </div>  

                <button type="submit">Post Job</button>

            </form>


            {/* Application count comes from state */}
            {/* Conditional rendering using if/else logic */}
            <h2>My Applications</h2>           
            {appliedJobs.length === 0 ? (
                <p>
                    You haven't applied to any jobs yet.
                    Explore the available work below!!
                </p>) :
                (
                    <p>
                        You have applied to {appliedJobs.length} job(S).
                    </p>
                )}



            <h2>Available Work</h2>
            {/* map() creates a JobCard for every job*/}

         { loading ? (
            <p>Loading Jobs....</p>
            ) : error ? (
                <p>Error : {error}</p>
            ): jobs.length===0 ? (
                <p>No jobs Available</p>
            ) :
            (
                jobs.map(job =>
                    (
                    <JobCard 
                    key={job.id}
                    title={job.title}
                    company={job.company}
                    budget={job.budget}
                    skills={job.skills}
                    description={job.description}
                    deadline={job.deadline}
                    additionalNotes={job.additionalNotes}
                    isApplied={appliedJobs.includes(job.id)}
                    onApply={() => handleApply(job.id)}

                    />
                ))
            )
        }


        </main>
    );
}

export default Home;