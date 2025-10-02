import SimpleTablePage from "../../../componant/global/SimpleTablePage";
import { getAllShifts } from "../../../api/apiServices/adminServices/ShiftServices";
import ListShift from "../../../componant/shift/ListShift";

export default function ShiftPage() {

    const columns = [
        'Nom du Shift',
        'Horaire',
        'Durée',
        'Type',
        'description',
      ];
  return (
    <SimpleTablePage 
      title="Liste des Shifts"
      addButtonTitle="Ajouter un Shift"
      addButtonLink="/admin/shifts/add"
     columns={columns}
     fetchDataFonction={getAllShifts}
     RowComponent={ListShift}
    />
  )
}

