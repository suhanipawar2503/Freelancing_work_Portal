import {Link} from 'react-router-dom';

function NotFound(){
  return(
    <main>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for doesn't exist.</p>

      <link to="/">Go Back Home</link>
    </main>
  );
}

export default NotFound;