const Card = ({ ticket,handelHidenTicket}) => {


 

    return (
        <div onClick={()=>handelHidenTicket(ticket)} className={`bg-white p-4 space-y-2 shadow-lg rounded-sm cursor-pointer`}>
            <div className="flex justify-between items-center">
                <h3 className="font-semibold text-xl">{ticket.title}</h3>
                <p className="bg-green-300 px-2 py-1 rounded-2xl text-green-800 font-semibold">{ticket.status}</p>
            </div>
            <div>
                <p className="text-gray-500">{ticket.description}</p>
            </div>
            <div className="flex justify-between items-center text-gray-500">
                <div className="space-x-4">
                    <span>#{ticket.id}</span>
                    <span className="font-semibold">{ticket.priority}</span>
                </div>
                <div className="space-x-2">
                    <span className="text-sm">{ticket.customer}</span>
                    <span>1/17/2004</span>
                </div>
            </div>
        </div>
    );
};

export default Card;