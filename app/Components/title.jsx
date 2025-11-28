export default function Title({ currentViewTitle }) {
    const titleText = currentViewTitle || "Monitored devices:";
    
    return (
        <h2 className="text-black font-bold text-xl justify-self-center p-4">
            {titleText}
        </h2>
    );
}