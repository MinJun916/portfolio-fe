import Image from 'next/image';

type ProjectHeroHeaderProps = {
  title: string;
  logoSrc?: string;
  showLogoFallback?: boolean;
};

const ProjectHeroHeader = ({ title, logoSrc, showLogoFallback = true }: ProjectHeroHeaderProps) => (
  <div className="flex items-center gap-4 sm:gap-5">
    {logoSrc ? (
      <div className="relative size-14 shrink-0 overflow-hidden rounded-xl sm:size-16">
        <Image
          src={logoSrc}
          alt=""
          fill
          unoptimized={!logoSrc.startsWith('/')}
          className="object-cover"
          sizes="64px"
        />
      </div>
    ) : showLogoFallback ? (
      <div className="bg-primary-foreground/10 text-primary-foreground flex size-14 shrink-0 items-center justify-center rounded-xl text-xl font-semibold sm:size-16 sm:text-2xl">
        {title.charAt(0)}
      </div>
    ) : null}
    <h1 className="text-foreground text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
      {title}
    </h1>
  </div>
);

export default ProjectHeroHeader;
