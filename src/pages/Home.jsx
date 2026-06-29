import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">

      <div className="bottom-content">

        <h1>Welcome to PopX</h1>

        <p>
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>

        <Link to="/register">
          <button className="btn1">
            Create Account
          </button>
        </Link>

        <Link to="/login">
          <button className="btn2">
            Already Registered? Login
          </button>
        </Link>

      </div>

    </div>
  );
}

export default Home;