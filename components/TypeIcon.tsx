import Image from 'next/image';

interface TypeIconProps {
    type: string;
    className?: string;
}

export default function TypeIcon({ type, className = '' }: TypeIconProps) {
    // Ensure type is lowercase for the URL
    const normalizedType = type.toLowerCase();

    return (
        <div className={`relative w-6 h-6 ${className}`} title={type}>
            <Image
                src={`https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/${normalizedType}.svg`}
                alt={`${type} icon`}
                fill
                className="object-contain"
                unoptimized // SVGs from GitHub might not need optimization or might have issues with Next.js image optimization if not configured perfectly
            />
        </div>
    );
}
