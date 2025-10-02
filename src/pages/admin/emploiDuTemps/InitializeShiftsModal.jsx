import * as React from "react"
import { cn } from "@/lib/utils"
import { useMediaQuery } from "@/hooks/use-media-query"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Settings } from "lucide-react"

export function InitializeShiftsModal({ onAutoAssign, onCustomAssign }) {
  const [open, setOpen] = React.useState(false)
  const isDesktop = useMediaQuery("(min-width: 768px)")

  const handleAutoAssign = () => {
    onAutoAssign()
    setOpen(false)
  }

  const handleCustomAssign = () => {
    onCustomAssign()
    setOpen(false)
  }

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="mr-2">
            <Settings className="mr-2 h-4 w-4" />
            Initialiser les shifts
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Options d'initialisation</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Button onClick={handleAutoAssign} className="w-full">
              Affectation automatique des shifts
            </Button>
            <Button variant="outline" onClick={handleCustomAssign} className="w-full">
              Affectation personnalisée des shifts
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button variant="outline" className="mr-2">
          <Settings className="mr-2 h-4 w-4" />
          Initialiser les shifts
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Options d'initialisation</DrawerTitle>
        </DrawerHeader>
        <div className="grid gap-4 p-4">
          <Button onClick={handleAutoAssign} className="w-full">
            Affectation automatique des shifts
          </Button>
          <Button variant="outline" onClick={handleCustomAssign} className="w-full">
            Affectation personnalisée des shifts
          </Button>
        </div>
        <DrawerClose asChild className="p-4">
          <Button variant="outline">Annuler</Button>
        </DrawerClose>
      </DrawerContent>
    </Drawer>
  )
}

// Dans votre composant principal
function EmploiDuTempsDetails() {
  // ... vos autres états et fonctions

  const handleAutoAssignShifts = () => {
    // Logique pour l'affectation automatique
    console.log("Exécution de l'affectation automatique")
    // Redirection si nécessaire
    // navigate('/auto-assign-shifts')
  }

  const handleCustomAssignShifts = () => {
    // Logique pour l'affectation personnalisée
    console.log("Redirection vers la page d'affectation personnalisée")
    // navigate('/custom-assign-shifts')
  }

  return (
    <div>
      {/* ... votre contenu existant */}
      
      {emploiDuTemps.tousLesJoursSansShifts && (
        <InitializeShiftsModal 
          onAutoAssign={handleAutoAssignShifts}
          onCustomAssign={handleCustomAssignShifts}
        />
      )}
    </div>
  )
}