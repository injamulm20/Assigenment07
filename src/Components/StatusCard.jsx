
const StatusCard = ({handelResolvdData, data}) => {

    return (
        <div className="bg-gray-100 p-4 rounded-sm">
            <h3 className="font-semibold text-xl">{data.title}</h3>
            <button onClick={()=>handelResolvdData(data)} className="bg-green-600 text-white px-4 py-2 rounded-xl font-semibold w-full mt-4">Complete</button>
        </div>
    );
};

export default StatusCard;