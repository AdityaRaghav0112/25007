import React from "react";

function Header() {
  return (
    <div>
      <nav className="navbar bg-dark navbar-expand-lg py-2" data-bs-theme="dark">
        <div className="container-fluid">
          <a className="navbar-brand">URL Shortener</a>
          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
        </div>
      </nav>
    </div>
  );
}

export default Header;
