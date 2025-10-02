import SimpleTablePage from "../../../componant/global/SimpleTablePage";
import { getMesDemandesConge } from "../../../api/apiServices/userServices/CongeServices";
import ListShift from "../../../componant/shift/ListShift";
import ListeDemande from "../../../componant/demandeConge/ListDemande";

export default function DemandeConge() {

    const columns = [
        'Date de début',
        'Date de fin',
        'Type de congé',
        'Nombre de jours',
        'Statut',
        'Motif',
        'Commentaire',
        'Actions'
      ];
  return (
    <SimpleTablePage 
      title="mes demandes de congé"
      addButtonTitle="Ajouter un demande"
      addButtonLink="/admin/shifts/add"
     columns={columns}
     fetchDataFonction={getMesDemandesConge}
     RowComponent={ListeDemande}
    />
  )
}
