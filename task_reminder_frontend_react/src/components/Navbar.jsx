// import { Link } from "react-router-dom";

// export default function Navbar() {
//   return (
//     <nav className="navbar navbar-dark bg-dark px-3">
//       <Link className="navbar-brand" to="/">Task Reminder</Link>

//       <div>
//         <Link className="btn btn-outline-light me-2" to="/add">Add Task</Link>
//         <Link className="btn btn-outline-light" to="/overview">Overview</Link>
//       </div>
//     </nav>
//   );
// }
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">MyWays</div>

      <div>
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/add" className="nav-link">Add Task</Link>
        <Link to="/overview" className="nav-link">Overview</Link>
        {/* <Link to="/login" className="btn btn-primary">Login</Link> */}
        <Link to="/tasks">TasksList</Link>

      </div>
    </nav>
  );
}
