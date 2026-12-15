
import { createContext, useState } from "react";

// 1. Create Context
export const ApplicationContext = createContext();

function ApplicationProvider({ children }) {

    // 2. Shared state: stores applied job IDs
    const [appliedJobs, setAppliedJobs] = useState([]);

    // 3. Shared function: Apply or Withdraw
    function handleApply(jobId) {

        if (appliedJobs.includes(jobId)) {

            // Remove job ID when withdrawing
            setAppliedJobs(previousJobs =>
                previousJobs.filter(id => id !== jobId)
            );

        } else {

            // Add job ID when applying
            setAppliedJobs(previousJobs => [
                ...previousJobs,
                jobId
            ]);

        }
    }

    return (
        // 4. Make data available to child components
        <ApplicationContext.Provider
            value={{ appliedJobs, handleApply }}
        >
            {children}
        </ApplicationContext.Provider>
    );
}

export default ApplicationProvider;
