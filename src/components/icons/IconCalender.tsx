import * as React from "react";

const CalenderIcon: React.FC<React.SVGProps<SVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
  >
    <g clipPath="url(#clip0_24703_15703)">
      <path
        fill="#4F4F4F"
        d="M20.906 1.875H18.75V.75a.75.75 0 0 0-1.5 0v1.125H6.75V.75a.75.75 0 0 0-1.5 0v1.125H3.094A3.097 3.097 0 0 0 0 4.969v15.937A3.097 3.097 0 0 0 3.094 24h17.812A3.097 3.097 0 0 0 24 20.906V4.97a3.097 3.097 0 0 0-3.094-3.094m-17.812 1.5H5.25v.75a.75.75 0 0 0 1.5 0v-.75h10.5v.75a.75.75 0 0 0 1.5 0v-.75h2.156c.88 0 1.594.715 1.594 1.594V6.75h-21V4.969c0-.88.715-1.594 1.594-1.594M20.906 22.5H3.094A1.596 1.596 0 0 1 1.5 20.906V8.25h21v12.656c0 .88-.715 1.594-1.594 1.594"
      ></path>
    </g>
    <defs>
      <clipPath id="clip0_24703_15703">
        <path fill="#fff" d="M0 0h24v24H0z"></path>
      </clipPath>
    </defs>
  </svg>
);

export default CalenderIcon;
