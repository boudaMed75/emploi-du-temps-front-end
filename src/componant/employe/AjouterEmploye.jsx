import React from 'react';
import CreateFormPage from '../global/CreateFormPage';

import { ajouterEmploye } from '../../api/apiServices/adminServices/EmployeServices';
//import { Role } from '../../../constants/roles'; // Assure-toi d’avoir une constante Role si tu veux faire un menu déroulant
import * as yup from 'yup';
 // Assurez-vous d'importer correctement votre enum Role



export default function AjouterEmployePage() {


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
       "Plongeur "
      
        ],
        "Hygiène & Entretien": [
          "Dame de Ménage (SMIG)",
          "Dame de Ménage"
        ],
        "Logistique": [
          "Économe"
        ],
        "Sécurité ": [
          "Agent de sécurité "
        ],
        "Animations": [
          "Dj"
        ]
      
      };

    const Role  = [
        {
            value: 'ADMIN',
            label: 'Admin'
        },
        {
            value: 'employe',
            label: 'Employé'
        },
        {
            value: 'manager',
            label: 'Manager'
        },
        {
            value: 'superviseur',
            label: 'Superviseur'
        }
    ]


    const validationSchema = yup.object().shape({
        cin: yup.string()
          .required("Le CIN est obligatoire")
          .min(5, "Le CIN doit contenir entre 5 et 20 caractères")
          .max(20, "Le CIN doit contenir entre 5 et 20 caractères")
          .matches(/^[a-zA-Z0-9]*$/, "Le CIN ne doit contenir que des caractères alphanumériques"),
        
        nom: yup.string()
          .required("Le nom est obligatoire")
          .min(2, "Le nom doit contenir entre 2 et 50 caractères")
          .max(50, "Le nom doit contenir entre 2 et 50 caractères")
          .matches(/^[a-zA-ZÀ-ÿ\-\\s]*$/, "Le nom ne doit contenir que des lettres"),
        
        prenom: yup.string()
          .required("Le prénom est obligatoire")
          .min(2, "Le prénom doit contenir entre 2 et 50 caractères")
          .max(50, "Le prénom doit contenir entre 2 et 50 caractères")
          .matches(/^[a-zA-ZÀ-ÿ\-\\s]*$/, "Le prénom ne doit contenir que des lettres"),
        
        service: yup.string()
          .required("Le service est obligatoire")
          .min(2, "Le service doit contenir entre 2 et 100 caractères")
          .max(100, "Le service doit contenir entre 2 et 100 caractères"),
        
        poste: yup.string()
          .required("Le poste est obligatoire")
          .min(2, "Le poste doit contenir entre 2 et 100 caractères")
          .max(100, "Le poste doit contenir entre 2 et 100 caractères"),
        
        dateEmbauche: yup.date()
          .required("La date d'embauche est obligatoire")
          .max(new Date(), "La date d'embauche doit être dans le passé ou aujourd'hui")
          .typeError("Veuillez entrer une date valide"),
        
        typeContrat: yup.string()
          .required("Le type de contrat est obligatoire")
          .min(2, "Le type de contrat doit contenir entre 2 et 50 caractères")
          .max(50, "Le type de contrat doit contenir entre 2 et 50 caractères"),
        
        salaireBase: yup.number()
          .required("Le salaire de base est obligatoire")
          .positive("Le salaire doit être positif")
          .min(2000, "Le salaire minimum est 2000")
          .typeError("Veuillez entrer un nombre valide"),
        
        email: yup.string()
          .required("L'email est obligatoire")
          .email("L'email doit être valide"),
        
        horairesTravail: yup.string()
          .required("Les horaires de travail sont obligatoires")
          .min(5, "Les horaires doivent contenir entre 5 et 100 caractères")
          .max(100, "Les horaires doivent contenir entre 5 et 100 caractères"),
        
        telephone: yup.string()
          .required("Le téléphone est obligatoire")
          .matches(
            /^(\+212|0)[5-7][0-9]{8}$/,
            "Numéro de téléphone marocain invalide (ex: +212612345678 ou 0612345678)"
          ),
        
        rib: yup.string()
          .required("Le RIB est obligatoire")
          .min(20, "Le RIB doit contenir entre 20 et 30 caractères")
          .max(30, "Le RIB doit contenir entre 20 et 30 caractères")
          .matches(/^[A-Za-z0-9]*$/, "Le RIB ne doit contenir que des caractères alphanumériques"),
        
        role: yup.mixed()
          .oneOf(Object.values(Role), "Le rôle est obligatoire")
          .required("Le rôle est obligatoire")
      });
      
    
  const initialFormData = {
    cin: '',
    nom: '',
    prenom: '',
    service: '',
    poste: '',
    dateEmbauche: new Date(),
    typeContrat: '',
    salaireBase: 2000,
    email: '',
    horairesTravail: '',
    telephone: '',
    rib: '',
    role: ''
  };

  const formSections = [
    {
      title: 'Informations personnelles',
      fields: [
        { type: 'text', name: 'cin', label: 'CIN', required: true },
        { type: 'text', name: 'nom', label: 'Nom', required: true },
        { type: 'text', name: 'prenom', label: 'Prénom', required: true },
        { type: 'text', name: 'email', label: 'Email', required: true },
        { type: 'text', name: 'telephone', label: 'Téléphone', required: true },
      ]
    },
    {
      title: 'Détails professionnels',
      fields: [
        { type: 'text', name: 'service', label: 'Service', required: true },
        { type: 'text', name: 'poste', label: 'Poste', required: true },
        { type: 'date', name: 'dateEmbauche', label: "Date d'embauche", required: true },
        { type: 'text', name: 'typeContrat', label: 'Type de contrat', required: true },
        { type: 'number', name: 'salaireBase', label: 'Salaire de base', min: 2000, step: 100, required: true },
        { type: 'text', name: 'horairesTravail', label: 'Horaires de travail', required: true },
      ]
    },
    {
      title: 'Informations bancaires et rôle',
      fields: [
        { type: 'text', name: 'rib', label: 'RIB', required: true },
        {
          type: 'select',
          name: 'role',
          label: 'Rôle',
          options: Object.values(Role).map(role => ({ value: role.value, label: role.label })),
          required: true
        }
      ]
    }
  ];

  return (
    <CreateFormPage
      title="Ajouter un nouvel employé"
      subtitle="Employés"
      initialFormData={initialFormData}
      formSections={formSections}
      createFunction={ajouterEmploye}
      
    />
  );
}
