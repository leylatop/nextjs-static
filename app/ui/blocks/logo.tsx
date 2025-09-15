import Image from 'next/image';

export const Logo = ({ className }: { className?: string }) => {
  return (
    <Image
      alt="Company name"
      src="/logo.svg?color=indigo&shade=500"
      width={100}
      height={100}
      className={`${className}`}
    />
  );
};