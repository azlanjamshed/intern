

// import { useEffect, useState } from "react";
// import { Message } from "primereact/message";
// import { ArtworkTable } from "./components/ArtworkTable";
// import type { Artwork } from "./types/artwork";
// import Footer from "./components/Footer";

// function App() {
//   const [artworks, setArtworks] = useState<Artwork[]>([]);
//   const [page, setPage] = useState<number>(1);
//   const [totalRecords, setTotalRecords] = useState<number>(0);
//   const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
//   const [loading, setLoading] = useState<boolean>(false);
//   // const [error, setError] = useState<string | null>(null);
//   const [first, setFirst] = useState<number>(0);

//   const rowsPerPage = 12;

  
//   const loadData = async (pageNumber: number) => {
//     try {
//       setLoading(true);
//       // setError(null);

//       const response = await fetch(
//         `https://api.artic.edu/api/v1/artworks?page=${pageNumber}`
//       );

//       // if (!response.ok) {
//       //   throw new Error("Failed to fetch artworks");
//       // }

//       const data = await response.json();
//       setArtworks(data.data);
//       setTotalRecords(data.pagination.total);
//     } catch {
//       // setError("Something went wrong while fetching data.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadData(page);
//   }, [page]);

 
//   const handleSelectionChange = (rows: Artwork[]) => {
//     setSelectedIds((prev) => {
//       const updated = new Set(prev);
//       const currentPageIds = artworks.map((a) => a.id);

     
//       currentPageIds.forEach((id) => updated.delete(id));

 
//       rows.forEach((row) => updated.add(row.id));

//       return updated;
//     });
//   };

//   const selectedRows = artworks.filter((art) =>
//     selectedIds.has(art.id)
//   );

  
//   const onPageChange = (e: any) => {
//     setFirst(e.first);
//     setPage(e.page + 1);
//   };

  
//   const handleBulkSelect = async (count: number) => {
//   if (count === 0) {
//     setSelectedIds(new Set()); 
//     return;
//   }

//   let collected = 0;
//   let pageToFetch = 1;
//   const newIds = new Set<number>();

//   while (collected < count) {
//     const res = await fetch(
//       `https://api.artic.edu/api/v1/artworks?page=${pageToFetch}`
//     );

//     if (!res.ok) break;

//     const data = await res.json();

//     for (const item of data.data) {
//       if (collected < count) {
//         newIds.add(item.id);
//         collected++;
//       }
//     }

//     if (data.data.length === 0) break;
//     pageToFetch++;
//   }

//   setSelectedIds(newIds);
// };

//   const firstRecord = (page - 1) * rowsPerPage + 1;
//   const lastRecord = Math.min(page * rowsPerPage, totalRecords);

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 flex flex-col">
      
//       <div className="mb-4 text-sm font-medium">
//         Selected:{" "}
//         <span className="text-indigo-600 font-semibold">
//           {selectedIds.size}
//         </span>{" "}
//         rows
//       </div>

     
//       {/* {error && (
//         <div className="mb-4">
//           <Message severity="error" text={error} />
//         </div>
//       )} */}

//       <ArtworkTable
//         artworks={artworks}
//         totalRecords={totalRecords}
//         loading={loading}
//         first={first}
//         rowsPerPage={rowsPerPage}
//         selectedRows={selectedRows}
//         onPageChange={onPageChange}
//         onSelectionChange={handleSelectionChange}
//         onBulkSelect={handleBulkSelect}
//         firstRecord={firstRecord}
//         lastRecord={lastRecord}
//       />
//         <div />

//   <Footer />

//     </div>
//   );
// }

// export default App;

import { useEffect, useState } from "react";
import { ArtworkTable } from "./components/ArtworkTable";
import type { Artwork } from "./types/artwork";
import Footer from "./components/Footer";

function App() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [page, setPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(false);
  const [first, setFirst] = useState(0);

  const rowsPerPage = 12;

  // Fetch artworks
  const loadData = async (pageNumber: number) => {
    setLoading(true);

    const response = await fetch(
      `https://api.artic.edu/api/v1/artworks?page=${pageNumber}`
    );

    const data = await response.json();

    setArtworks(data.data);
    setTotalRecords(data.pagination.total);

    setLoading(false);
  };

  useEffect(() => {
    loadData(page);
  }, [page]);

  // Handle row selection
  const handleSelectionChange = (rows: Artwork[]) => {
    const updated = new Set(selectedIds);
    const currentPageIds = artworks.map((a) => a.id);

    currentPageIds.forEach((id) => updated.delete(id));
    rows.forEach((row) => updated.add(row.id));

    setSelectedIds(updated);
  };

  const selectedRows = artworks.filter((art) =>
    selectedIds.has(art.id)
  );

  // Pagination
  const onPageChange = (e: any) => {
    setFirst(e.first);
    setPage(e.page + 1);
  };

  // Bulk selection
  const handleBulkSelect = async (count: number) => {
    if (count === 0) {
      setSelectedIds(new Set());
      return;
    }

    let collected = 0;
    let pageToFetch = 1;
    const newIds = new Set<number>();

    while (collected < count) {
      const res = await fetch(
        `https://api.artic.edu/api/v1/artworks?page=${pageToFetch}`
      );

      const data = await res.json();

      for (const item of data.data) {
        if (collected < count) {
          newIds.add(item.id);
          collected++;
        }
      }

      pageToFetch++;
    }

    setSelectedIds(newIds);
  };

  const firstRecord = (page - 1) * rowsPerPage + 1;
  const lastRecord = Math.min(page * rowsPerPage, totalRecords);

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col">
      <div className="mb-4 text-sm font-medium">
        Selected:{" "}
        <span className="text-blue-700 font-bold">
          {selectedIds.size} {" "}
        </span>
        rows
      </div>

      <ArtworkTable
        artworks={artworks}
        totalRecords={totalRecords}
        loading={loading}
        first={first}
        rowsPerPage={rowsPerPage}
        selectedRows={selectedRows}
        onPageChange={onPageChange}
        onSelectionChange={handleSelectionChange}
        onBulkSelect={handleBulkSelect}
        firstRecord={firstRecord}
        lastRecord={lastRecord}
      />

      <div className="flex-grow" />
      <Footer />
    </div>
  );
}

export default App;