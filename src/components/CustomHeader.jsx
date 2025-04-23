

const CustomHeader = ({header,discribtion}) => {
    return (
        <div className="flex flex-col justify-center items-center py-8  gap-3">
            <h1 className="text-4xl font-bold">{header}</h1>
            <p className="text-lg font-semibold text-gray-500 max-w-4xl text-center">{discribtion}</p>
        </div>
    );
};

export default CustomHeader;