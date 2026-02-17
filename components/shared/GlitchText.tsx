"use client";

export const GlitchText = ({ text }: { text: string }) => {
  return (
    <div className="relative group inline-block">
      <span className="relative z-10">{text}</span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-cyber-primary opacity-0 group-hover:opacity-70 group-hover:translate-x-[2px] group-hover:skew-x-12 transition-all duration-200 select-none">
        {text}
      </span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-cyber-accent opacity-0 group-hover:opacity-70 group-hover:-translate-x-[2px] group-hover:-skew-x-12 transition-all duration-200 select-none delay-75">
        {text}
      </span>
    </div>
  );
};
