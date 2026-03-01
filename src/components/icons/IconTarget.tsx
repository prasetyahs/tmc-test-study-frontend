import * as React from "react";

const TargetIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <circle cx="12" cy="12" r="10" stroke="#154886" strokeWidth="2" fill="none" />
    <circle cx="12" cy="12" r="6" stroke="#154886" strokeWidth="2" fill="none" />

  </svg>
);

export default TargetIcon;
