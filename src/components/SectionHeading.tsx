import type { ReactNode } from "react";

export default function SectionHeading({
  children,
  index,
  subtitle,
}: {
  children: ReactNode;
  index: string;
  subtitle?: string;
}) {
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-[#0a192f]/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:static lg:mx-0 lg:mb-8 lg:w-auto lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
      <div className="flex items-center gap-2">
        <span className="text-[#4fd1c5] font-mono text-sm">{index}.</span>
        <h1 className="text-sm font-bold uppercase tracking-widest text-[#ccd6f6] lg:text-2xl lg:normal-case lg:tracking-normal">
          {children}
        </h1>
        <div className="ml-4 hidden h-px flex-1 bg-[#233554] lg:block" />
      </div>
      {subtitle && (
        <p className="mt-0.5 text-xs text-[#8892b0] lg:mt-1 lg:ml-8 lg:text-sm">{subtitle}</p>
      )}
    </div>
  );
}

export function Highlight({ children }: { children: ReactNode }) {
  return <span className="text-[#ccd6f6] font-medium">{children}</span>;
}

export function TechTags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
      {tags.map((tech) => (
        <li key={tech}>
          <div className="flex items-center rounded-full bg-[#4fd1c5]/10 px-3 py-1 font-mono text-[11px] font-medium tracking-wider leading-5 text-[#4fd1c5]">
            {tech}
          </div>
        </li>
      ))}
    </ul>
  );
}
