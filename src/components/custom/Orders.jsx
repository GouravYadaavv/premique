import React, { useEffect, useState } from 'react'
import { Card } from '../ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import OrderProductTile from './OrderProductTile';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../ui/pagination';
import { IndianRupee } from 'lucide-react';
import axios from 'axios';

const Orders = () => {
     
  const [orders, setOrders] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPages] = useState(1);

  useEffect(() => {
     const fetchOrders = () => {
      try {
        axios.get(import.meta.env.VITE_API_URL + `/get-all-orders?page=${currentPage}&limit=10`,
        {
          headers : {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }).then((res) => {
          const  {data, totalPages, currentPage} =res.data;
          setOrders(data);
          setTotalPages(totalPages);
          setCurrentPages(currentPage);

        })
      } catch (error) {
        
      }
     };
      fetchOrders()
  }, [currentPage])

  const updateOrderStatus = async (orderId, status) => {
    try {
      const res = await axios.put(
        import.meta.env.VITE_API_URL + `/update-order-status/${orderId}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      //  if (res.data.success) {
      //    // UI refresh karo
      //    setOrders((prev) =>
      //      prev.map((o) => (o._id === orderId ? { ...o, status } : o))
      //    );
      //  }
    } catch (error) {}
  };

  return (
    <>
      <h1 className="text-3xl font-bold mb-2 ml-3">Orders</h1>
      <div className="flex flex-col gap-5 mx-auto ">
        <div className="space-y-8">
          <div className="p-4 space-y-4">
            <h3 className="text-xl font-medium">Order Summary</h3>

            <div className="grid space-y-1 gap-2">
              {orders.length === 0 ? (
                <h2 className="text-primary text-3xl">NObody Orders</h2>
              ) : (
                orders.map((item) => (
                  <Card key={item._id} className="space-y-2 p-3 shadow-md">
                    <div className="grid sm:grid-cols-3 gap-2">
                      {item?.products?.map((product) => (
                        <OrderProductTile key={product._id} {...product} />
                      ))}
                    </div>
                    <hr />
                    <div>
                      <p className="flex justify-between sm:justify-start sm:gap-2 items-center px-3">
                        <span className="font-bold">Total:</span>
                        <span className="flex items-center text-sm text-gray-800">
                          <IndianRupee size={18} />
                          {/* agar backend me amount nahi hai to yaha calculate karo */}
                          {item?.products?.reduce(
                            (acc, p) => acc + (p.id?.price || 0) * p.quantity,
                            0
                          )}
                        </span>
                      </p>

                      <p className="flex justify-between sm:justify-start sm:gap-2 items-center px-3">
                        <span className="font-bold">Address:</span>
                        <span className="text-sm text-gray-800">
                          {item?.address?.street}, {item?.address?.landmark},{" "}
                          {item?.address?.city}, {item?.address?.state} -{" "}
                          {item?.address?.pincode}
                        </span>
                      </p>

                      <p className="flex justify-between sm:justify-start sm:gap-2 items-center px-3">
                        <span className="font-bold">Date:</span>
                        <span className="text-sm text-gray-800">
                          {new Date(item?.createdAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )}{" "}
                          {new Date(item?.createdAt).toLocaleTimeString(
                            "en-IN",
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                            }
                          )}
                        </span>
                      </p>

                      <p className="flex justify-between sm:justify-start sm:gap-2 items-center px-3">
                        <span className="font-bold">Name:</span>
                        <span className="text-sm text-gray-800">
                          {item?.userId?.name}
                        </span>
                      </p>

                      {/* <p className="flex justify-between sm:justify-start sm:gap-2 items-center px-3">
                        <span className="font-bold">Email:</span>
                        <span className="text-sm text-gray-800">
                          gourav@gmail.com
                        </span>
                      </p> */}

                      <p className="flex justify-between sm:justify-start sm:gap-2 items-center px-3">
                        <span className="font-bold">Phone : </span>
                        <span className="text-sm text-gray-800">
                          {item?.phone}
                        </span>
                      </p>

                      {/* <p className="flex justify-between sm:justify-start sm:gap-2 items-center px-3">
                        <span className="font-bold">Payment ID:</span>
                        <span className="text-sm text-gray-300">
                          ANJHYFJGUHTYDKONSD
                        </span>
                      </p> */}
                    </div>
                    <Select
                      defaultValue={item.status}
                      onValueChange={(status) => {
                        if (confirm("Do you really want to update status?")) {
                          updateOrderStatus(item._id, status);
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="packed">Packed</SelectItem>
                        <SelectItem value="in transit">In Transit</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="failed">Failed</SelectItem>
                      </SelectContent>
                    </Select>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>

        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={() => {
                  setCurrentPages((currentPage) =>
                    currentPage >= 2 ? currentPage - 1 : 1
                  );
                }}
              />
            </PaginationItem>
            <PaginationItem>
              {Array.from({ length: totalPages }, (data, i) => (
                <PaginationLink
                  href="#"
                  key={i}
                  onClick={() => setCurrentPages(i + 1)}
                >
                  {i + 1}
                </PaginationLink>
              ))}
            </PaginationItem>

            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={() => setCurrentPages(currentPage + 1)}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </>
  );
}

export default Orders
