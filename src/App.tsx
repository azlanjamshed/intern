import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

interface Artwork {
  id: number;
  title: string;
  artist_display: string;
  inscriptions:string;
  place_of_origin: string;
  date_start: number;
  date_end: number;
}

function App() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalRecords, setTotalRecords] = useState<number>(0);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const loadData = async (pageNumber: number) => {
    try {
      const response = await fetch(
        `https://api.artic.edu/api/v1/artworks?page=${pageNumber}`
      );
      const data = await response.json();
      setArtworks(data.data);
      setTotalRecords(data.pagination.total);
    } catch (error) {
      console.log("Error fetching data");
    }
  };

  useEffect(() => {
    loadData(page);
  }, [page]);

  const onSelectionChange = (e: any) => {
    const selectedRows: Artwork[] = e.value;
    const currentPageIds = artworks.map((a) => a.id);
    const newSelectedRows = selectedRows.map((r) => r.id);

    let newIds = selectedIds.filter((id) => !currentPageIds.includes(id));

    newSelectedRows.forEach((id) => {
      newIds.push(id);
    });

    setSelectedIds(newIds);
  };

  

  const onPage = (e: any) => {
    setPage(e.page + 1);
  };

  const selectedRows = artworks.filter((a) => selectedIds.includes(a.id));

  const firstRecord = (page - 1) * 12 + 1;
  const lastRecord = Math.min(page * 12, totalRecords);

  const paginatorLeft = (
    <span style={{ fontSize: "15px", color: "#555" }}>
      Showing <strong>{firstRecord}</strong> to <strong>{lastRecord}</strong> of <strong>{totalRecords}</strong> entries
    </span>
  );

  return (
    <div >
      <div style={{ marginBottom: "10px", fontWeight: 500 }}>
  Selected: <span style={{ color: "blue" }}> {selectedIds.length} </span>rows
</div>

      <DataTable
        value={artworks}
        stripedRows
        lazy
        paginator
        rows={12}
        first={(page - 1) * 12}
        totalRecords={totalRecords}
        onPage={onPage}
        paginatorPosition="bottom"
        paginatorTemplate="PrevPageLink PageLinks NextPageLink"
        paginatorLeft={paginatorLeft}
        selectionMode="multiple"
        selection={selectedRows}
        onSelectionChange={onSelectionChange}
          
      >
        <Column selectionMode="multiple" style={{ width: "3rem" }} />
        <Column field="title" header="TITLE" bodyStyle={{ fontSize: "14px", fontWeight: "700", color: "black" }}
  headerStyle={{ fontSize: "14px", fontWeight: "400",color: "#444343ff" }}  />
        <Column field="place_of_origin" header="PLACE OF ORIGIN" bodyStyle={{ fontSize: "14px", color: "#444343ff" }}
  headerStyle={{ fontSize: "14px", fontWeight: "400",color: "#444343ff" }}  />
        <Column field="artist_display" header="ARTIST" bodyStyle={{ fontSize: "14px", color: "#444343ff" }}
  headerStyle={{ fontSize: "14px", fontWeight: "400",color: "#444343ff" }}  />
        <Column
          field="inscriptions"
          header="INSCRIPTIONS"
          bodyStyle={{ fontSize: "14px", color: "#444343ff" }}
          headerStyle={{ fontSize: "14px", fontWeight: "400",color: "#444343ff" }}
          body={(row: Artwork) =>
            row.inscriptions ? <span style={{ color: "#444343ff", fontSize: "14px" }}>{row.inscriptions}</span> : <span style={{ color: "#888", fontSize: "14px" }}>N/A</span>
          }
        />
        <Column field="date_start" header="START DATE" bodyStyle={{ fontSize: "14px", color: "#444343ff" }}
  headerStyle={{ fontSize: "14px", fontWeight: "400",color: "#444343ff" }}  />
        <Column field="date_end" header=" END DATE" bodyStyle={{ fontSize: "14px", color: "#444343ff" }}
  headerStyle={{ fontSize: "14px", fontWeight: "400",color: "#444343ff" }}  />
      </DataTable>
    </div>
  );
}

export default App;
