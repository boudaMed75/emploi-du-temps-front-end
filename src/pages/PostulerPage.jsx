import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';

const departementsEtServices = {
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
  // ... autres départements
};

export default function RecruitmentForm() {
  const [step, setStep] = useState(1);
  const [selectedDepartement, setSelectedDepartement] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  
  const [formData, setFormData] = useState({
    // Étape 1: Données personnelles
    nom: '',
    prenom: '',
    cin: '',
    dateNaissance: '',
    
    // Étape 2: Poste
    departement: '',
    poste: '',
    experience: '',
    competences: '',
    
    // Étape 3: Coordonnées
    email: '',
    telephone: '',
    adresse: '',
    
    // Étape 4: CV
    cv: null,
    experiencePro: ''
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleDepartementChange = (value) => {
    setSelectedDepartement(value);
    setFormData(prev => ({ 
      ...prev, 
      departement: value,
      poste: ''
    }));
  };

  const nextStep = () => {
    // Validation avant de passer à l'étape suivante
    if (step === 1 && (!formData.nom || !formData.prenom || !formData.cin)) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }
    if (step === 2 && (!formData.departement || !formData.poste)) {
      toast.error('Veuillez sélectionner un département et un poste');
      return;
    }
    if (step === 3 && (!formData.email || !formData.telephone)) {
      toast.error('Veuillez fournir vos coordonnées');
      return;
    }
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.cv) {
      toast.error('Veuillez télécharger votre CV');
      return;
    }

    setIsUploading(true);
    const toastId = toast.loading('Envoi de votre candidature...');

    try {
      // Simulation d'envoi
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Candidature complète:', formData);
      toast.success('Candidature envoyée avec succès!', { id: toastId });
      
      // Réinitialisation
      setFormData({
        nom: '',
        prenom: '',
        cin: '',
        dateNaissance: '',
        departement: '',
        poste: '',
        experience: '',
        competences: '',
        email: '',
        telephone: '',
        adresse: '',
        cv: null,
        experiencePro: ''
      });
      setSelectedDepartement('');
      setStep(1);
      
    } catch (error) {
      toast.error(`Erreur: ${error.message}`, { id: toastId });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            Formulaire de Recrutement
          </CardTitle>
          <div className="flex justify-center mt-4">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4].map((stepNumber) => (
                <div key={stepNumber} className="flex items-center gap-2">
                  <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step === stepNumber 
                        ? 'bg-primary text-primary-foreground' 
                        : step > stepNumber 
                          ? 'bg-green-500 text-white' 
                          : 'bg-muted'
                    }`}
                  >
                    {stepNumber}
                  </div>
                  {stepNumber < 4 && <div className="w-6 h-1 bg-muted"></div>}
                </div>
              ))}
            </div>
          </div>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6 mt-6">
            {/* Étape 1: Données personnelles */}
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Informations Personnelles</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nom">Nom *</Label>
                    <Input
                      id="nom"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="prenom">Prénom *</Label>
                    <Input
                      id="prenom"
                      name="prenom"
                      value={formData.prenom}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cin">CIN *</Label>
                    <Input
                      id="cin"
                      name="cin"
                      value={formData.cin}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateNaissance">Date de Naissance</Label>
                    <Input
                      id="dateNaissance"
                      name="dateNaissance"
                      type="date"
                      value={formData.dateNaissance}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Étape 2: Poste */}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Informations sur le Poste</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <Label>Département *</Label>
                    <Select
                      value={selectedDepartement}
                      onValueChange={handleDepartementChange}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un département" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(departementsEtServices).map((dept) => (
                          <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Poste *</Label>
                    <Select
                      value={formData.poste}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, poste: value }))}
                      disabled={!selectedDepartement}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={selectedDepartement ? "Sélectionnez un poste" : "Sélectionnez d'abord un département"} />
                      </SelectTrigger>
                      <SelectContent>
                        {selectedDepartement && departementsEtServices[selectedDepartement]?.map((poste) => (
                          <SelectItem key={poste} value={poste}>{poste}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience">Années d'expérience</Label>
                    <Input
                      id="experience"
                      name="experience"
                      type="number"
                      min="0"
                      value={formData.experience}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="competences">Compétences clés</Label>
                    <Input
                      id="competences"
                      name="competences"
                      value={formData.competences}
                      onChange={handleChange}
                      placeholder="Listez vos compétences séparées par des virgules"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Étape 3: Coordonnées */}
            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Coordonnées</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telephone">Téléphone *</Label>
                    <Input
                      id="telephone"
                      name="telephone"
                      type="tel"
                      value={formData.telephone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="adresse">Adresse</Label>
                    <Input
                      id="adresse"
                      name="adresse"
                      value={formData.adresse}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Étape 4: CV */}
            {step === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Votre CV et Expérience</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cv">Télécharger votre CV (PDF) *</Label>
                    <div className="flex items-center gap-4">
                      <Input
                        id="cv"
                        name="cv"
                        type="file"
                        accept=".pdf"
                        onChange={handleChange}
                        className="file:text-foreground"
                        required
                      />
                      {formData.cv && (
                        <span className="text-sm text-muted-foreground">
                          {formData.cv.name}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experiencePro">Expérience professionnelle (en bref) *</Label>
                    <Textarea
                      id="experiencePro"
                      name="experiencePro"
                      value={formData.experiencePro}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Décrivez votre expérience pertinente pour ce poste en 3-4 phrases..."
                      required
                    />
                  </div>
                </div>
              </div>
            )}
          </CardContent>

          <CardFooter className="flex justify-between">
            {step > 1 ? (
              <Button type="button" variant="outline" onClick={prevStep}>
                Précédent
              </Button>
            ) : (
              <div></div> // Empty div to maintain space
            )}
            
            {step < 4 ? (
              <Button type="button" onClick={nextStep}>
                Suivant
              </Button>
            ) : (
              <Button type="submit" disabled={isUploading}>
                {isUploading ? 'Envoi en cours...' : 'Soumettre la candidature'}
              </Button>
            )}
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}