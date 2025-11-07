import { use, useState } from "react";
import Card from "./Card";
import ResolvedCard from "./ResolvedCard";
import StatusCard from "./StatusCard";

const MainSection = ({ fetchData, handelStatus, showStatus, resolveddata, handelResolvdData }) => {
  const data = use(fetchData)


  const [hidenTicket, setHidenTicket] = useState(data)
  const handelHidenTicket = (clickData) => {
    setHidenTicket(prev => prev.filter(ticket => ticket.id !== clickData.id));

    handelStatus(clickData)
  }


  return (
    <div className="max-w-[1440px] p-6 mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">

      {/* Left Section */}
      <div className="md:col-span-3">
        <h1 className="text-3xl font-bold mb-4">Customer Tickets</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {
            hidenTicket.map(ticket => <Card key={ticket.id} ticket={ticket} handelHidenTicket={handelHidenTicket}></Card>)
          }

        </div>
      </div>

      {/* Right Section */}
      <div>
        <h1 className="text-3xl font-bold mb-4">Task Status</h1>
        <div className="space-y-4 mb-6 bg-white p-4">
          
          {showStatus && showStatus.length > 0 ? (
            showStatus.map(data => <StatusCard handelResolvdData={handelResolvdData} data={data} key={data.id}></StatusCard>)
          ) : (
            <p className="text-gray-500 py-4">Select a ticket to add to Task Status</p>
          )}
        </div>

        <h1 className="text-3xl font-bold mb-4">Resolved Task</h1>
        <div className="space-y-4 bg-white p-4 rounded-sm shadow-lg">

          {
            resolveddata && resolveddata.length > 0 ? (resolveddata.map(data => <ResolvedCard data={data} key={data.id}></ResolvedCard>)):(
              <p className="text-gray-500 py-4">No resolved tasks yet.</p>
            )
          }
        </div>
      </div>

    </div>
  );
};

export default MainSection;
