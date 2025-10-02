import React from 'react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { MoreVertical } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const ListeDemande = ({ el }) => {
  // Formater les dates
  const formatDate = (date) => {
    return date ? format(new Date(date), 'PPP', { locale: fr }) : '';
  };

  // Déterminer la couleur du badge selon le statut
  const getBadgeVariant = () => {
    switch(el.statut) {
      case 'APPROUVEE': return 'success';
      case 'REJETEE': return 'destructive';
      default: return 'secondary'; // EN_ATTENTE
    }
  };

  // Traduire le type de congé
  const translateType = (type) => {
    const translations = {
      'ANNUEL': 'Congé annuel',
      'MALADIE': 'Congé maladie',
      'MATERNITE': 'Congé maternité',
      'PATERNITE': 'Congé paternité',
      'SANS_SOLDE': 'Congé sans solde',
      'FORMATION': 'Congé formation'
    };
    return translations[type] || type;
  };

  return (
    <tr className="border-b hover:bg-muted/50 transition-colors">
      <td className="px-4 py-3">
        {formatDate(el.dateDebut)}
      </td>
      <td className="px-4 py-3">
        {formatDate(el.dateFin)}
      </td>
      <td className="px-4 py-3">
        {translateType(el.typeConge)}
      </td>
      <td className="px-4 py-3">
        {el.nombreJours} jours
      </td>
      <td className="px-4 py-3">
        <Badge variant={getBadgeVariant()}>
          {el.statut === 'EN_ATTENTE' ? 'En attente' : el.statut}
        </Badge>
      </td>
      <td className="px-4 py-3">
        {el.motif || '-'}
      </td>
      <td className="px-4 py-3">
        {el.commentaire || '-'}
      </td>
      <td className="px-4 py-3 text-right">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="h-4 w-4" />
              <span className="sr-only">Actions</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem>
              Afficher
            </DropdownMenuItem>
            {el.statut === 'EN_ATTENTE' && (
              <>
                <DropdownMenuItem>
                  Modifier
                </DropdownMenuItem>
                <DropdownMenuSeparator />
              </>
            )}
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              Supprimer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </td>
    </tr>
  );
};

export default ListeDemande;