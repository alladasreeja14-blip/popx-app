import { useLocation } from "react-router-dom";

function Account() {
  const location = useLocation();

  const data = location.state || {};

  return (
    <div className="container">

      <div className="account-header">
        <h3>Account Settings</h3>
      </div>

      <div className="profile">

        <div className="profile-image">
          <img
            src="https://i.pravatar.cc/150?img=32"
            alt="Profile"
          />

          <div className="camera">
            📷
          </div>
        </div>

        <div className="profile-info">
          <h3>{data.fullName || "Marry Doe"}</h3>

          <p>{data.email || "marrydoe@gmail.com"}</p>
        </div>

      </div>

      <p className="about">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
        Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
        Dolore Magna Aliquyam Erat, Sed Diam.
      </p>

      <div className="dashed"></div>

    </div>
  );
}

export default Account;