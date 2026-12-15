import {useState, useEffect} from "react";

function VisitTimer(){
  const [seconds, setSeconds] = useState(0);
  useEffect(()=>{
    //start timer when the component mounts
    const timer = setInterval(()=>{
      setSeconds(previousSeconds => previousSeconds + 1);
    },1000);

    //clean up stop timer when component unmounts

    return()=>{
      clearInterval(timer);
      console.log("Timer stopped - component unmounted");
    };



  },[]);

  const minutes = Math.floor(seconds/60);
  const remainingSeconds = seconds % 60;

  return(
    <div>
      <h3>Portal Visit Timer</h3>

      <p>
        Time Spent:
        {minutes} minn {remainingSeconds} sec
      </p>
    </div>
  );

}

export default VisitTimer;