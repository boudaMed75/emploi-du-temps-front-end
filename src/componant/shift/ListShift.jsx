import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { MoreVertical } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const ListShift = ({ el }) => {
  // Fonction pour formater l'heure
  const formatTime = (time) => {
    return time ? time.substring(0, 5) : '';
  };

  // Déterminer la variante du badge en fonction du type
  const getBadgeVariant = () => {
    switch(el.type) {
      case 'JOUR': return 'default';
      case 'NUIT': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <tr className="border-b hover:bg-muted/50 transition-colors">
      <td className="px-4 py-3 font-medium">
        {el.nom}
      </td>
      <td className="px-4 py-3">
        {formatTime(el.heureDebut)}
      </td>
      <td className="px-4 py-3">
        {formatTime(el.heureFin)}
      </td>
      <td className="px-4 py-3">
        {el.dureeHeures}h
      </td>
      <td className="px-4 py-3">
        <Badge variant={getBadgeVariant()}>
          {el.type}
        </Badge>
      </td>
      <td className="px-4 py-3">
        {el.description || '-'}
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
            <DropdownMenuItem>
              Modifier
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              Supprimer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </td>
    </tr>
  );
};

export default ListShift;