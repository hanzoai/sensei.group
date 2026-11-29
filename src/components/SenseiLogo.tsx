import React from "react";

interface SenseiLogoProps {
  className?: string;
}

/**
 * Iconic 4-blade geometric Sensei mark restored from sensei-group/site.
 */
const SenseiLogo: React.FC<SenseiLogoProps> = ({ className = "sg-brand-mark" }) => (
  <svg
    version="1.1"
    viewBox="0 0 165 165"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <g transform="translate(-373.44913,-19.478908)">
      <path
        fill="currentColor"
        d="m 373.44913,103.10174 38.83375,-9.677422 24.31762,14.267992 9.67742,37.59305 z"
      />
      <path
        fill="currentColor"
        d="m 412.77916,92.183623 37.84119,-9.677419 13.89578,-24.565757 -10.1737,-38.461539 z"
      />
      <path
        fill="currentColor"
        d="m 465.88089,59.42928 9.55335,37.344914 24.31762,14.019846 38.70968,-9.92555 z"
      />
      <path
        fill="currentColor"
        d="m 499.00744,111.91067 -37.34491,9.42928 -14.26799,25.1861 9.67742,37.96527 z"
      />
    </g>
  </svg>
);

export default SenseiLogo;
