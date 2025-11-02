import { Link } from "react-router-dom";
import logo from "../images/cropped_image 2.png";

export default function Splash() {
  const dateTime = new Date().toLocaleString();

  return (
    <div style={{ textAlign: "center", marginTop: "10%" }}>
      <img src={logo} className="logo" alt="logo" />
      <h2>{dateTime}</h2>
      <h1>To-Do App</h1>
      <Link to="/todo"><button>Start</button></Link>
    </div>
  );
}
