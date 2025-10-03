import React from 'react'
import { Card } from '../ui/card'
import { Colors } from '@/constants/colors';
import { ArrowDownToLine, IndianRupee } from 'lucide-react';


let color = Colors.customYellow;
const OrderData = ({
    amount=100,
    address='123 Main St, Springfield',
    status='Pending',
    createdAt='2023-10-01',
    updatedAt='2023-10-02',
    products,
    orders,
    phone
}) => {


  return (
    <Card className="grid gap-2 p-2">
      {products.map((product) => (
        <div
          key={product._id}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center border p-3 rounded-lg bg-gray-100 dark:bg-zinc-900"
        >
        

          <div className="flex items-center gap-2 ">
            <img
              src={product?.id?.images?.[0].url}
              alt={product?.id?.name}
              className="w-20 h-30 aspect-[2/3] rounded-lg object-cover"
            />
            <div className="grid gap-1">
              <h1 className="font-semibold text-sm sm:text-lg">
                {product?.name}
              </h1>
              <p className="flex flex-col sm:flex-row  text-sm sm:text-md gap-2 sm:gap-4 text-gray-900 my-2 sm:my-0">
                {/* <span>
                  Color :{" "}
                  <span style={{ backgroundColor: color }}>{color}</span>
                </span>

                <span className="hidden sm:block">|</span> */}
                <span>
                  Status : <span className="capitalize">{status}</span>{" "}
                </span>
              </p>
            </div>
          </div>
          <div className="flex sm:flex-col gap-3 sm:gap-0 mt-2 sm:mt-0 sm:items-center items-end">
            <h2 className="text-md  sm:text-xl font-bold flex items-center dark:text-customYellow">
              <IndianRupee size={18} /> {product?.id?.price * product.quantity}
            </h2>
            <p className="dark:text-customYellow text-end">
              Qty : {product?.quantity}
            </p>
          </div>
        </div>
      ))}

      <div className="flex flex-col sm:flex-row justify-between sm:items-center ">
        <span>
          Ordered On :{" "}
          <span className="capiatalize text-sm">
            {new Date(createdAt).toLocaleString()}
          </span>
        </span>
        {/* <span className="hover:underline text-sm cursor-pointer flex items-center gap-1 text-customYellow">
          <ArrowDownToLine size={15} /> Download Invoice
        </span> */}
      </div>
      <hr />
      <span>
        Delivery At :{" "}
        <span className="capiatalize">
          {" "}
          <p>
            {address?.street}, {address?.landmark}
          </p>
          <p>
            {address?.city}, {address?.state} - {address?.pincode}
          </p>
        </span>
        <hr className="mt-1" />
        <span>
          {" "}
          <p>Phone: {phone}</p>
        </span>
      </span>
    </Card>
  );
}

export default OrderData
