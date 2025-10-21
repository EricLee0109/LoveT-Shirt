
export default function GridLayout({item}: {item: React.ReactNode[]}){
    return(
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {item}
        </div>
    )
}