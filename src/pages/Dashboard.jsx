import { useEffect, useState } from "react";
import api from "../api/axios";

function Dashboard() {
  const [apiData, setApiData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/posts/1")
      .then((response) => {
        setApiData(response.data);
        console.log("API Data:", response.data);
      })
      .catch((error) => {
        setError(error.message);
        console.log("API Error:", error.message);
      });
  }, []);

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <p className="mt-2 text-gray-500">
        Welcome to SuperMarket Management.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="font-bold">Total Products</h2>
          <p className="text-3xl mt-2">6</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="font-bold">Total Orders</h2>
          <p className="text-3xl mt-2">12</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="font-bold">Customers</h2>
          <p className="text-3xl mt-2">20</p>
        </div>
      </div>

      <div className="bg-white p-5 rounded-lg shadow mt-6">
        <h2 className="text-xl font-bold mb-3">
          Axios API Testing
        </h2>

        {error && (
          <p className="text-red-500">
            API Error: {error}
          </p>
        )}

        {apiData && (
          <div>
            <p><b>API ID:</b> {apiData.id}</p>
            <p><b>Title:</b> {apiData.title}</p>
            <p><b>Description:</b> {apiData.body}</p>
          </div>
        )}

        {!apiData && !error && (
          <p className="text-gray-500">
            Loading API data...
          </p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;