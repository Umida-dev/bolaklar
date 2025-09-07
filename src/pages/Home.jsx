import React from "react";
import Checkbox from "../components/checkbox";
import PrepTimeDropdown from "../components/PrepTimeDropdown";

function Home() {
  return (
    <div>
      <a className="btn" href="">
        Button
      </a>

      <div className="search-bar">
        <div className="search-input-wrapper">
          <img
            className="search-icon"
            src="../public/images/icon-search.svg"
            alt=""
            width={20}
            height={20}
          />

          <input
            type="text"
            placeholder="Search by name or ingredient..."
            aria-label="Search by name or ingredient"
          />
        </div>
      </div>
      <div className="checkbox"></div>
      <PrepTimeDropdown />
    </div>
  );
}

export default Home;
