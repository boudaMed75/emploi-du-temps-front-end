// src/pages/dashboard.jsx
import React, { useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

import { ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export function DashboardPage() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle>Total Users</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">1,234</p>
          <p className="text-sm text-gray-500 mt-2">+12% from last month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Revenue</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">$34,567</p>
          <p className="text-sm text-gray-500 mt-2">+8% from last month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">42</p>
          <p className="text-sm text-gray-500 mt-2">+3 from last week</p>
        </CardContent>
      </Card>

      <Card className="md:col-span-2 lg:col-span-3">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <ActivityItem 
              title="Project Update" 
              description="Team completed phase 1" 
              time="2 hours ago"
            />
            <ActivityItem 
              title="New User" 
              description="John Doe registered" 
              time="5 hours ago"
            />
            <ActivityItem 
              title="System Maintenance" 
              description="Completed scheduled maintenance" 
              time="1 day ago"
            />
          </div>
        </CardContent>
      </Card>
    </div>
    <BrandForm />
    </>
    
  );
}

function ActivityItem({ title, description, time }) {
  return (
    <div className="border-b pb-4 last:border-0 last:pb-0">
      <h3 className="font-medium">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
      <p className="text-xs text-gray-400 mt-1">{time}</p>
    </div>
  );
}


export function BrandForm({
  formData = {
    nom: "",
    description: "",
    logoUrl: "",
    paysOrigine: ""
  },
  handleInputChange = () => {},
  handleSubmit = (e) => e.preventDefault(),
  isSubmitting = false,
  notification = { show: false, type: "", message: "" },
  setNotification = () => {}
}) {
  // Show toast when notification changes
  useEffect(() => {
    if (notification.show) {
      if (notification.type === "error") {
        toast.error(notification.message);
      } else {
        toast.success(notification.message);
      }
      setNotification({ ...notification, show: false });
    }
  }, [notification, setNotification]);

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <Link
              to="/espace-employe/admin/marques"
              className="w-fit h-fit shadow-sm p-2 rounded-md bg-white hover:bg-indigo-300 transition-colors cursor-pointer"
            >
              <ChevronLeft size={25} className="text-black" strokeWidth={3} />
            </Link>
            <div className="pl-3">
              <p className="font-medium">Ajouter une marque</p>
              <p className="text-sm">Gestion des marques</p>
            </div>
          </div>
          <Button
            type="submit"
            className="shadow-sm bg-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? "En cours..." : "Sauvegarder"}
          </Button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Ajouter une nouvelle marque
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="nom" className="text-gray-700">
                Nom de la marque*
              </Label>
              <Input
                type="text"
                id="nom"
                name="nom"
                value={formData.nom}
                onChange={handleInputChange}
                placeholder="Ex: uriage, caudalie..."
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-gray-700">
                Description*
              </Label>
              <Input
                type="text"
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Description courte"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="logoUrl" className="text-gray-700">
                URL du logo*
              </Label>
              <Input
                type="text"
                id="logoUrl"
                name="logoUrl"
                value={formData.logoUrl}
                onChange={handleInputChange}
                placeholder="https://example.com/logo.png"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="paysOrigine" className="text-gray-700">
                Pays d'origine*
              </Label>
              <Input
                type="text"
                id="paysOrigine"
                name="paysOrigine"
                value={formData.paysOrigine}
                onChange={handleInputChange}
                placeholder="Ex: France, USA..."
                required
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}