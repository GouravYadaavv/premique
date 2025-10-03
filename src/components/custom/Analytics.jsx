import React, { useEffect, useState } from 'react'
import { SidebarInset } from '../ui/sidebar'
import { Activity, CreditCard, DollarSign, Users } from 'lucide-react';
import { Chart1 } from './Chart1';
import { Card } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import axios from 'axios';

const Analytics = () => {
  const [metrics, setMetrics] = useState({});
  const [summary, setSummary] = useState([]);
  const [allEvents, setAllEvents] = useState([]);
  const [productEvents, setProductEvents] = useState([]);


  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const baseURL = import.meta.env.VITE_API_URL;

        // 1. Summary (counts by eventType)
        const resSummary = await axios.get(baseURL + "/analytics/summary");
        setSummary(resSummary.data.summary);

        // 2. All Events
        const resAll = await axios.get(baseURL + "/analytics");
        setAllEvents(resAll.data.data);

        // 3. Product Wise (example: productId = "123")
        const resProduct = await axios.get(baseURL + "/analytics/product/");
        setProductEvents(resProduct.data.events);
      } catch (error) {
        console.error("Error fetching analytics:", error);
      }
    };

    fetchAnalytics();
  }, []);


  useEffect(() => {
    const getMetrics = async () => {
      try {
        const res = await axios.get(
          import.meta.env.VITE_API_URL + "/get-metrics",
          {headers:{
            Authorization :`Bearer ${localStorage.getItem("token")}`
          }}
        );
    

        const {data} = res.data;
        setMetrics(data);
        console.log(data)
      } catch (error) {
        
      }
    }
    getMetrics();
  }, [])
  return (
    <div className="w-screen md:w-[90vw] xl:w-[75vw] flex justify-center items-center">
      <SidebarInset>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="grid auto-rows-min gap-4 md:grid-cols-4">
            <div className="bg-muted/50 h-fit rounded-xl p-4">
              <div className="flex justify-between items-center">
                <h3 className=" text-md font-semibold">Total Sales </h3>
                <DollarSign size={16} />
              </div>
              <div className="grid mt-2">
                <span className="text-bold text-2xl">
                  {/* ₹{metrics?.totalSales?.count} */}
                  ₹3,45,780
                </span>
                <span className="text-xs font-semibold text-gray-400">
                  +{metrics?.totalSales?.growth}% from last month
                </span>
              </div>
            </div>

            <div className="bg-muted/50 h-fit rounded-xl p-4">
              <div className="flex justify-between items-center">
                <h3 className=" text-md font-semibold">Users </h3>
                <Users size={16} />
              </div>
              <div className="grid mt-2">
                <span className="text-bold text-2xl">
                  {/* +{metrics?.users?.count} */}
                  +1987
                </span>
                <span className="text-xs font-semibold text-gray-400">
                  +{metrics?.users?.growth}% from last month
                </span>
              </div>
            </div>

            <div className="bg-muted/50 h-fit rounded-xl p-4">
              <div className="flex justify-between items-center">
                <h3 className=" text-md font-semibold">Sales </h3>
                <CreditCard size={16} />
              </div>
              <div className="grid mt-2">
                <span className="text-bold text-2xl">
                  {/* ₹{metrics?.sales?.count} */}
                  ₹50,600
                </span>
                <span className="text-xs font-semibold text-gray-400">
                  +{metrics?.sales?.growth}% from last month
                </span>
              </div>
            </div>

            <div className="bg-muted/50 h-fit rounded-xl p-4">
              <div className="flex justify-between items-center">
                <h3 className=" text-md font-semibold"> Active Users </h3>
                <Activity size={16} />
              </div>
              <div className="grid mt-2">
                <span className="text-bold text-2xl">
                  {/* {metrics?.activeNow?.count} */}
                  302
                </span>
                <span className="text-xs font-semibold text-gray-400">
                  +{metrics?.activeNow?.growth}% from last month
                </span>
              </div>
            </div>

        
          </div>

          {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {summary.map((item) => (
              <div key={item._id} className="bg-muted/50 h-fit rounded-xl p-4">
                <h3 className="text-md font-semibold capitalize">{item._id}</h3>
                <p className="text-2xl font-bold">{item.total}</p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <h3 className="font-bold text-lg">Recent Events</h3>
            <ul className="mt-2 space-y-2">
              {allEvents.slice(0, 500).map((event) => (
                <li
                  key={event._id}
                  className="flex justify-between bg-gray-100 p-3 rounded-lg"
                >
                  <span>{event.eventType}</span>
                  <span className="text-gray-500 text-sm">
                    {new Date(event.timestamp).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <h3 className="font-bold text-lg">Product 123 Analytics</h3>
            <ul className="mt-2 space-y-2">
              {productEvents.map((event) => (
                <li
                  key={event._id}
                  className="flex justify-between bg-gray-100 p-3 rounded-lg"
                >
                  <span>{event.eventType}</span>
                  <span className="text-gray-500 text-sm">
                    {new Date(event.timestamp).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          </div> */}

          <div className="flex flex-col sm:flex-row gap-4">
            <Chart1 />
            <div className="bg-muted/50 p-5 rounded-lg">
              <h3 className="font-bold text-xl">Recents Sales</h3>
              <p className="text-sm mt-1 my-8">You make 40 sales this month.</p>
              <div className="flex flex-1 flex-col gap-4">
                <div className="h-fit py-1 w-full xl:w-[30rem] rounded-lg flex justify-between items-center">
                  <div className="flex gap-4">
                    <Avatar>
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-md font-semibold capitalize">
                        Gourav Kumar
                      </h3>
                      <p className="text-sm text-gray-400">gourav@test.com</p>
                    </div>
                  </div>
                  <h3 className="font-bold">₹5060</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </div>
  );
}

export default Analytics
