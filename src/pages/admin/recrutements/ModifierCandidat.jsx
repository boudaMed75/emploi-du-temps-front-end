import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';
import { z } from 'zod';
import apiClient from '../../../config/axiosConfig';

const candidatSchema = z.object({
  nom: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  prenom: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  telephone: z.string().min(10, "Le téléphone doit contenir au moins 10 chiffres"),
  cni: z.string().min(6, "La CNI doit contenir au moins 6 caractères"),
  service: z.string().min(1, "Veuillez sélectionner un service"),
  poste: z.string().min(1, "Veuillez sélectionner un poste"),
  cv: z.any()
    .refine(file => !file || file.size <= 5 * 1024 * 1024, "Le fichier ne doit pas dépasser 5MB")
    .refine(file => !file || file.type === "application/pdf", "Seuls les fichiers PDF sont acceptés")
});

const servicesEtPostes = {
  "Salle & Service": [
    "DIRECTEUR RESTAURANT",
    "Chef de Salle",
    "Chef de Rang",
    "Commis",
    "Barista",
    "Hôtesse d'Accueil",
    "Vendeuse en Restaurant"
  ],
  "Cuisine": [
    "Chef de Cuisine",
    "Chef de Partie",
    "Cuisinière Spécialisée en Cuisine Marocaine",
    "Commis de Cuisine",
    "Plongeur"
  ],
  "Hygiène & Entretien": ["Dame de Ménage"],
  "Logistique": ["Économe"],
  "Sécurité": ["Agent de sécurité"],
  "Animations": ["Dj"],
  "RH": ["Admin", "Manager", "Gestionnaire"]
};

export default function ModifierCandidat() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    cni: '',
    service: '',
    poste: '',
    cv: null,
    cvFileName: ''
  });
  const [errors, setErrors] = useState({});
  const [selectedService, setSelectedService] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCandidat = async () => {
      try {
        let candidatData;
        
        if (location.state?.candidat) {
          candidatData = location.state.candidat;
        } else {
          const response = await apiClient.get(`/admin/candidat/${id}`);
          candidatData = response.data;
        }

        setFormData({
          nom: candidatData.nom,
          prenom: candidatData.prenom,
          email: candidatData.email,
          telephone: candidatData.telephone,
          cni: candidatData.cni,
          service: candidatData.service,
          poste: candidatData.poste,
          cv: null,
          cvFileName: candidatData.cvFileName || ''
        });
        
        setSelectedService(candidatData.service);
        setLoading(false);
      } catch (error) {
        toast.error(`Erreur: ${error.message}`);
        navigate('/admin/candidats');
      }
    };

    fetchCandidat();
  }, [id, location.state, navigate]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleServiceChange = (value) => {
    setSelectedService(value);
    setFormData(prev => ({
      ...prev,
      service: value,
      poste: '' // Reset poste when service changes
    }));
    
    if (errors.service) {
      setErrors(prev => ({ ...prev, service: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Validate form data (cv is optional for update)
      const validationData = { ...formData };
      if (!validationData.cv) {
        delete validationData.cv;
      }
      candidatSchema.parse(validationData);
      setErrors({});
  
      // Create FormData for file upload
      const formDataToSend = new FormData();
      
      // Ajouter les champs textuels
      formDataToSend.append('nom', formData.nom);
      formDataToSend.append('prenom', formData.prenom);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('telephone', formData.telephone);
      formDataToSend.append('cni', formData.cni);
      formDataToSend.append('service', formData.service);
      formDataToSend.append('poste', formData.poste);
      
      // Ajouter le fichier CV seulement s'il a été modifié
      if (formData.cv instanceof File) {
        formDataToSend.append('cvDocument', formData.cv);
      }
  
      const toastId = toast.loading('Mise à jour du candidat...');
      
      // Envoi avec le bon content-type
      const response = await apiClient.put(`/admin/candidat/${id}`, formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        transformRequest: (data, headers) => {
          return data;
        }
      });
  
      if (response.status === 200) {
        toast.success('Candidat modifié avec succès', { id: toastId });
        navigate(`/espace-employe/admin/candidats/${id}`);
      }
      
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors = {};
        error.errors.forEach(err => {
          fieldErrors[err.path[0]] = err.message;
        });
        setErrors(fieldErrors);
        toast.error('Veuillez corriger les erreurs dans le formulaire');
      } else {
        console.error('Erreur complète:', error);
        toast.error(error.message || "Erreur lors de la mise à jour du candidat");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div className="container mx-auto py-8 px-4 max-w-2xl text-center">Chargement...</div>;
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-center">Modifier le Candidat</CardTitle>
        </CardHeader>
        
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Informations personnelles */}
              <div className="space-y-2">
                <Label htmlFor="nom">Nom *</Label>
                <Input
                  id="nom"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  className={errors.nom ? 'border-destructive' : ''}
                />
                {errors.nom && <p className="text-sm text-destructive">{errors.nom}</p>}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="prenom">Prénom *</Label>
                <Input
                  id="prenom"
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleChange}
                  className={errors.prenom ? 'border-destructive' : ''}
                />
                {errors.prenom && <p className="text-sm text-destructive">{errors.prenom}</p>}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'border-destructive' : ''}
                />
                {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="telephone">Téléphone *</Label>
                <Input
                  id="telephone"
                  name="telephone"
                  type="tel"
                  value={formData.telephone}
                  onChange={handleChange}
                  className={errors.telephone ? 'border-destructive' : ''}
                />
                {errors.telephone && <p className="text-sm text-destructive">{errors.telephone}</p>}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="cni">CNI *</Label>
                <Input
                  id="cni"
                  name="cni"
                  value={formData.cni}
                  onChange={handleChange}
                  className={errors.cni ? 'border-destructive' : ''}
                />
                {errors.cni && <p className="text-sm text-destructive">{errors.cni}</p>}
              </div>

              {/* Service et Poste */}
              <div className="space-y-2">
                <Label>Service *</Label>
                <Select
                  value={selectedService}
                  onValueChange={handleServiceChange}
                >
                  <SelectTrigger className={errors.service ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Sélectionnez un service" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.keys(servicesEtPostes).map((service) => (
                      <SelectItem key={service} value={service}>{service}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.service && <p className="text-sm text-destructive">{errors.service}</p>}
              </div>
              
              <div className="space-y-2">
                <Label>Poste *</Label>
                <Select
                  value={formData.poste}
                  onValueChange={(value) => {
                    setFormData(prev => ({ ...prev, poste: value }));
                    if (errors.poste) setErrors(prev => ({ ...prev, poste: null }));
                  }}
                  disabled={!selectedService}
                  className={errors.poste ? 'border-destructive' : ''}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={selectedService ? "Sélectionnez un poste" : "Sélectionnez d'abord un service"} />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedService && servicesEtPostes[selectedService]?.map((poste) => (
                      <SelectItem key={poste} value={poste}>{poste}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.poste && <p className="text-sm text-destructive">{errors.poste}</p>}
              </div>

              {/* CV */}
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="cv">CV (PDF)</Label>
                <div className="flex items-center gap-4">
                  <Input
                    id="cv"
                    name="cv"
                    type="file"
                    accept=".pdf"
                    onChange={handleChange}
                    className={`file:text-foreground ${errors.cv ? 'border-destructive' : ''}`}
                  />
                  {formData.cv ? (
                    <span className="text-sm text-muted-foreground">
                      {formData.cv instanceof File ? formData.cv.name : formData.cvFileName}
                    </span>
                  ) : (
                    <span className="text-sm text-muted-foreground">
                      Aucun nouveau fichier sélectionné (le CV actuel sera conservé)
                    </span>
                  )}
                </div>
                {errors.cv && <p className="text-sm text-destructive">{errors.cv}</p>}
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex justify-end gap-4">
            <Button 
              type="button" 
              variant="outline"
              onClick={() => navigate(`/espace-employe/admin/candidats/${id}`)}
            >
              Annuler
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Enregistrement...' : 'Enregistrer les modifications'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}