const About = () => {
  return (
    <div className="page">
      <h1>About This App</h1>

      <p style={{ maxWidth: "600px", marginTop: "15px", lineHeight: "25px" }}>
        This React application is created to demonstrate the concept of{" "}
        <b>React Router</b>. It contains multiple pages such as Home, About,
        Users List, and User Detail page.
      </p>

      <p style={{ maxWidth: "600px", marginTop: "15px", lineHeight: "25px" }}>
        The main goal of this project is to understand how routing works in a
        React application. It also helps in learning navigation, dynamic routes
        using parameters, and linking between different pages.
      </p>

      <h2 style={{ marginTop: "30px" }}>Features of this Application</h2>

      <ul style={{ marginTop: "15px", textAlign: "left", lineHeight: "28px" }}>
        <li>Multi-page navigation using React Router</li>
        <li>Home, About, Users and User Detail pages</li>
        <li>Dynamic Routing using /users/:id</li>
        <li>Navigation bar with active route highlighting</li>
        <li>Responsive UI with basic CSS styling</li>
      </ul>

      <p style={{ maxWidth: "600px", marginTop: "20px", lineHeight: "25px" }}>
        This project is a part of my React assignment to improve skills in
        frontend development and routing.
      </p>
    </div>
  );
};

export default About;
