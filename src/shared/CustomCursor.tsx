import { forwardRef } from "react";

interface CustomCursorProps {
  size?: number;
  background?: string;
}

const CustomCursor = forwardRef<HTMLDivElement, CustomCursorProps>(
  ({ size = 150, background = "#B2F6E3" }, ref) => (
    <div
      ref={ref}
      className="fixed top-0 left-0 pointer-events-none z-[99999] flex items-center justify-center rounded-full"
      style={{ width: size, height: size, background, opacity: 0, willChange: "transform" }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#000000"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13 5H19V11" />
        <path d="M19 5L5 19" />
      </svg>
    </div>
  )
);

CustomCursor.displayName = "CustomCursor";

export default CustomCursor;
