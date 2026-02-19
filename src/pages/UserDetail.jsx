import { useParams, useNavigate } from "react-router-dom";
import users from "../data/users";

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = users.find((u) => u.id === parseInt(id));

  if (!user) {
    return (
      <div className="page">
        <h2>User Not Found</h2>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>User Detail</h1>

      <div className="card">
        <h2>{user.name}</h2>
        <p>{user.email}</p>

        <button
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            border: "none",
            borderRadius: "6px",
            background: "yellow",
            fontWeight: "bold",
            cursor: "pointer",
          }}
          onClick={() => navigate("/users")}
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default UserDetail;
