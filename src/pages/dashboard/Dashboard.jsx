import React from "react";

const Dashboard =()=>{
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800">📊 Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Welcome back! Here is your overview.
      </p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-lg bg-white shadow p-4">
          <h2 className="text-lg font-semibold">Users</h2>
          <p className="text-2xl font-bold">1,245</p>
        </div>
        <div className="rounded-lg bg-white shadow p-4">
          <h2 className="text-lg font-semibold">Sales</h2>
          <p className="text-2xl font-bold">$9,876</p>
        </div>
        <div className="rounded-lg bg-white shadow p-4">
          <h2 className="text-lg font-semibold">Messages</h2>
          <p className="text-2xl font-bold">27</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
