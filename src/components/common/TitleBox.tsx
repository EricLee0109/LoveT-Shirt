
interface TitleBoxProps {
    title: string;
    positon?: 'center' | 'left' | 'right';
}

export default function TitleBox({ title, positon = 'center' }: TitleBoxProps) {
    return (
        <div className="container mx-auto px-4 py-4">
            <h1 className={`text-3xl lg:text-5xl text-${positon} font-holtwood font-black text-secondary-500 drop-shadow-lg`}
                style={{
                    textShadow: `
                        8px 8px 0px #1e40af,
                        16px 16px 0px rgba(0,0,0,0.2)
                    `,
                    letterSpacing: '0.05em'
                }}
            >
                {title}
            </h1>
        </div>
        );
}