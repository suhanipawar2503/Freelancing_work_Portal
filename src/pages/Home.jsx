import { useState , useRef, useEffect } from "react";
import JobCard from "../components/JobCard";
import VisitTimer from "../components/VisitTimer";


function Home() {

    //all job information is stored in one arrayy
    const [jobs, setJobs] = useState ([
        {
            id: 1,
            title: "E-Commerece Website",
            company: "Tech Startup",
            budget: "₹50,000",
            skills: "React, Node.js",
            description: "Build an online shopping website for a startup.",
            deadline: "30 Days",
            additionalNotes:""
        },
        {
            id: 2,
            title: "Portfolio Website",
            company: "Design",
            budget: "₹20,000",
            skills: "React , CSS",
            description: "Create a professional portfolio website.",
            deadline: "15 Days",
            additionalNotes:""

        },
        {
            id: 3,
            title: "Mobile App UI",
            company: "Startup Hub",
            budget: "₹30,000",
            skills: "Fllutter, UI/UX",
            description: "Design a modern mobile application interface.",
            deadline: "20 Days",
            additionalNotes:""
        }
    ]);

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



    // State stored in the parent component
    // It stores the IDs of jobs that the freelancer has applied to
    const [appliedJobs, setAppliedJobs] = useState([]);


    useEffect(

        ()=>{
            const count=appliedJobs;
            if(count===0){
                document.title="Freelancing Work Portal";
            }else{
                document.title=`${count} Application${count>1?"s":""}| Freelancing Work Portal`;
            }
        },
        [appliedJobs.length]

    );


    // This function is passed to JobCard through props
    function handleApply(jobId) {

        // Check whether the freelancer has already applied
        // If already applied, remove the application
        if (appliedJobs.includes(jobId)) {

            setAppliedJobs(previousJobs =>
                previousJobs.filter(id => id !== jobId)
            );
        }
        else {// If not applied, add the application

            setAppliedJobs(previousJobs => [...previousJobs, jobId]);

        }
    }

    // Handle the form submission 
    function handleSubmit(event){
        // Prevent the default form submission behavior
        event.preventDefault();

        //Read the uncontrolled input using ref
        const additionalNotes= additionalNotesRef.current.value;

        //create a new job object
        const newJob={
            id:Date.now(),
            title:title,
            company:company,
            budget:`₹${budget}`,
            skills:skills,
            description:description,
            deadline:deadline,
            additionalNotes:additionalNotes

        }

        //add the new job to the existing jobs array
        setJobs(previousJobs => [...previousJobs, newJob]);

        //clear the form fields after submission
        setTitle("");
        setCompany("");
        setBudget("");
        setSkills("");
        setDescription("");
        setDeadline("");

        // clear the uncontrolled input field
        additionalNotesRef.current.value="";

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
                    <lable>Company Name:</lable>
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

            {
                jobs.map(job => (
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
            }


        </main>
    );
}

export default Home;