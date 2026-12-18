type ProjectHeroMetaProps = {
  period: string | null;
  role: string | null;
  techStack: string[];
};

export const ProjectTechTags = ({ techStack }: Pick<ProjectHeroMetaProps, 'techStack'>) => (
  <div className="flex flex-wrap gap-2">
    {techStack.map((tech, index) => (
      <span
        key={index}
        className="border-foreground/10 bg-primary-foreground/5 text-foreground/80 rounded-md border px-2.5 py-1 text-[13px] leading-snug"
      >
        {tech}
      </span>
    ))}
  </div>
);

const ProjectHeroMeta = ({ period, role, techStack }: ProjectHeroMetaProps) => {
  const fields = [
    { label: '기간', value: period },
    { label: '역할', value: role },
  ].filter(({ value }) => Boolean(value));

  if (fields.length === 0 && techStack.length === 0) return null;

  return (
    <div className="border-foreground/10 flex flex-col gap-7 border-t pt-7 sm:gap-8 sm:pt-8">
      {fields.map(({ label, value }) => (
        <div key={label} className="flex flex-col gap-2">
          <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase sm:text-sm">
            {label}
          </p>
          <p className="text-foreground/80 text-[15px] leading-[1.6] sm:text-base">{value}</p>
        </div>
      ))}
      {techStack.length > 0 && (
        <div className="flex flex-col gap-2.5">
          <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase sm:text-sm">
            기술 스택
          </p>
          <ProjectTechTags techStack={techStack} />
        </div>
      )}
    </div>
  );
};

export default ProjectHeroMeta;
