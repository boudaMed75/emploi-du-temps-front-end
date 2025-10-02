import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
// FIX 1: Ajout de 'deleteBloc' depuis le service
import { getBlocById, deleteBloc } from '../../../api/apiServices/adminServices/blocService';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { Edit, Trash2, ArrowLeft } from 'lucide-react';
// FIX 2: Ajout de l'import pour le composant 'Label'
import { Label } from "@/components/ui/label";

export default function BlocDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bloc, setBloc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBloc = async () => {
      setLoading(true);
      try {
        const blocData = await getBlocById(id);
        setBloc(blocData);
        setError(null);
      } catch (err) {
        console.error("Error fetching bloc details:", err);
        setError(err.message || "Une erreur est survenue.");
        toast.error("Erreur lors du chargement des détails du bloc");
      } finally {
        setLoading(false);
      }
    };
    
    fetchBloc();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce bloc ?")) {
      try {
        await deleteBloc(id);
        toast.success("Bloc supprimé avec succès");
        // FIX 3: Mise à jour du chemin de navigation
        navigate('/espace-employe/admin/blocs');
      } catch (err) {
        console.error("Error deleting bloc:", err);
        toast.error(err.message || "Erreur lors de la suppression");
      }
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4 max-w-2xl">
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-48 mx-auto" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-8 w-full" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-8 w-full" />
            </div>
          </CardContent>
          <CardFooter className="flex justify-end space-x-3">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-8 px-4 max-w-2xl text-center">
        <Card>
          <CardContent className="py-8">
            <p className="text-red-500 text-xl">Erreur: {error}</p>
            <Button 
              className="mt-4" 
              variant="outline"
              // FIX 4: Mise à jour du chemin de navigation
              onClick={() => navigate('/espace-employe/admin/blocs')}
            >
              Retour à la liste
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-2xl">
      <Card>
        <CardHeader className="flex flex-row justify-between items-center">
          <CardTitle className="text-2xl">Détails du Bloc</CardTitle>
          <Button 
            size="sm" 
            variant="outline" 
            // FIX 5: Mise à jour du chemin de navigation
            onClick={() => navigate('/espace-employe/admin/blocs')}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour
          </Button>
        </CardHeader>

        <CardContent className="space-y-6 mt-6">
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-2">
              <Label className="font-semibold text-gray-700">Nom</Label>
              <p className="border rounded-md px-4 py-2 bg-gray-50 min-h-[40px]">{bloc?.nom}</p>
            </div>

            <div className="space-y-2">
              <Label className="font-semibold text-gray-700">Localisation</Label>
              <p className="border rounded-md px-4 py-2 bg-gray-50 min-h-[40px]">{bloc?.localisation}</p>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-end space-x-3">
          <Button 
            variant="outline" 
            // FIX 6: Mise à jour du chemin de navigation
            onClick={() => navigate(`/espace-employe/admin/blocs/edit/${id}`)}
          >
            <Edit className="mr-2 h-4 w-4" />
            Modifier
          </Button>
          <Button 
            variant="destructive"
            onClick={handleDelete}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Supprimer
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}