import { Link } from "react-router-dom";
import "../assets/css/dashboard.css";
const Dashboard = () => {
  return (
    <div>
        <header>
    <div className="dash">
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Contact</a></li>

      </ul>
      <div className="icondash">
<div className="icons">
<i className="fa-solid fa-magnifying-glass"></i>
<i className="fa-solid fa-user"></i>
<i className="fa-solid fa-heart"></i>
      </div>

      <Link to='/'><button  >Log out</button></Link>
      </div>
      
    </div>
</header>
<div className="dashboard">
  <div className="dashtext">
<h1>Welcome to our page</h1>
<p>Manage, analyze, and grow your community in one place.</p>
<button>Get Started</button>
  </div>

</div>
    </div>
  )
}

export default Dashboard