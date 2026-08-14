import { columns, Employee } from "./columns"
import { DataTable } from "./data-table"

import { useState, useEffect, useContext } from 'react';

function getData(): Promise<Employee[]> {

    console.log(" ------------- getData ------------- ")
    // const [data, setData] = useState([]);
    const url = 'http://localhost:8000/api/employee'
    return fetch(url, {
        method: 'get',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    }
    ).then(Response => {
        if (!Response.ok) {
            throw new Error('Network response was not ok');
        }
        return Response.json()
    }
    ).then(data => {
        // console.log('Success', data.message);
        // setData(data.message);
        return data.message;
    }
    ).catch(
        error => {
            console.error('Error occurred', error);
            if (error.errors) {
                console.error('Laravel Validation Errors:', error.errors);
            }
        }
    )
}

export default function DemoPage() {
    let FetchData : Employee[] = []
    const [isClient, setIsClient] = useState(false);
    const [AsyncData, setAsyncData] = useState(FetchData);


    useEffect(() => {
        setIsClient(true);
    }, [setIsClient]);

    useEffect(() => {
        getData().then((data) => {
            setAsyncData(data)
            console.log(data)
        });
    }, [setAsyncData])


    if (isClient === true) {
        console.log(" -------- Page Rendered -------- ")

        return (
            <div className="container mx-auto py-10">
                <DataTable columns={columns} data={AsyncData} />
            </div>
        )
    }
    else {
        console.log(" -------- Page Rendering -------- ")
        return null
    }
}













// function getData(): Payment[] {


//     // Fetch data from your API here.
//     return [
//         {
//             id: "728ed52f",
//             amount: 100,
//             status: "pending",
//             email: "m@example.com",
//         },
//         {
//             id: "728ed52f",
//             amount: 100,
//             status: "pending",
//             email: "m@example.com",
//         },
//         {
//             id: "728edwerawer52f",
//             amount: 1206,
//             status: "pending",
//             email: "m@ergser.com",
//         },
//         // ...
//     ]
// }

// export default function DemoPage() {
//     const data = getData()

//     return (
//         <div className="container mx-auto py-10">
//             <DataTable columns={columns} data={data} />
//         </div>
//     )
// }






// async function getData(): Promise<Payment[]> {
//     // Fetch data from your API here.
//     return [
//         {
//             id: "728ed52f",
//             amount: 100,
//             status: "pending",
//             email: "m@example.com",
//         },
//         // ...
//     ]
// }



//  export default async function DemoPage() {
//     const [isClient, setIsClient] = useState(false);

//     useEffect(() => {
//         setIsClient(true);
//     }, []);

//     if (!isClient) {
//         return (
//             <div>

//             </div>
//         ); // Renders nothing on the server or during initial hydration
//     }
//     else
//     {
//         const data = await getData()
//         return (
//             <div className="container mx-auto py-10">
//                 <DataTable columns={columns} data={data} />
//             </div>
//         )
//     }
// }
