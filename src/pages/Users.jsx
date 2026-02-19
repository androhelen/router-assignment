import { Link } from "react-router-dom";
import users from "../data/users";

const Users = () => {
  return (
    <div className="page">
      <h1>Users List</h1>

      <p style={{ maxWidth: "600px", marginTop: "10px", lineHeight: "25px" }}>
        Below is the list of users available in our system. Click on{" "}
        <b>View Details</b> to see the individual user information using dynamic
        routing.
      </p>

      {users.map((user) => (
        <div className="card" key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>

          <p style={{ fontSize: "14px", marginTop: "8px", color: "#ccc" }}>
            User ID: {user.id}
          </p>

          <Link className="link" to={`/users/${user.id}`}>
            View Details
          </Link>
        </div>
      ))}

      <p style={{ marginTop: "20px", fontSize: "14px", color: "#bbb" }}>
        Total Users: {users.length}
      </p>
    </div>
  );
};

export default Users;
