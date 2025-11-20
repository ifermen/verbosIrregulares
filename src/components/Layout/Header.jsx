import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="d-flex flex-wrap justify-content-center p-3 border-bottom bg-dark">
      <h1 className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-white">Verbs</h1>
      <ul className="nav nav-pills">
        <li className="nav-item gap-5">
          <Link className="btn btn-light" to="/home">Home</Link>
        </li>
        <li className="nav-item gap-5">
          <Link className="btn btn-light" to="/verb">Verb</Link>
        </li>
        <li className="nav-item">
          <Link className="btn btn-light" to="/about">About</Link>
        </li>
        <li className="nav-item">
          <Link className="btn btn-light" to="/contact">Contact</Link>
        </li>
      </ul>
    </header>
  );
};

export default Header;
