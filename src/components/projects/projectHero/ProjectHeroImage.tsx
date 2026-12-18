import Image from 'next/image';

const ProjectHeroImage = ({ imageSrc }: { imageSrc: string }) => (
  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl md:aspect-square md:min-h-[320px]">
    <Image
      src={imageSrc}
      alt=""
      fill
      unoptimized={!imageSrc.startsWith('/')}
      className="object-cover"
      sizes="(max-width: 768px) 100vw, 50vw"
      priority
    />
  </div>
);

export default ProjectHeroImage;
