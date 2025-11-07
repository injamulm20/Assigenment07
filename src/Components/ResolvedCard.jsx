import { ImCheckmark } from "react-icons/im";
const ResolvedCard = ({data}) => {
    return (
        <div className="bg-green-100 p-4 rounded-sm">
            <h3 className="font-semibold text-xl">{data.title}</h3>
            <h6 className="text-green-700 font-semibold flex items-center gap-1"><ImCheckmark></ImCheckmark>Completed</h6>
        </div>
    );
};

export default ResolvedCard;