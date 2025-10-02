import { createContext, useContext, useState } from "react";
import { ForbiddenDialog } from "../componant/error/ForbiddenDialog";

const ForbiddenContext = createContext();

export function ForbiddenProvider({ children }) {
  const [dialogState, setDialogState] = useState({
    isOpen: false,
    title: "Accès refusé",
    message: "Vous n'êtes pas autorisé à accéder à ce service.",
    countdownDuration: 600,
    redirectUrl: "/login",
    buttonText: "Se connecter maintenant"
  });

  const showForbiddenDialog = (props = {}) => {
    setDialogState(prev => ({
      ...prev,
      isOpen: true,
      ...props // Écrase les valeurs par défaut avec les props passées
    }));
  };

  const closeForbiddenDialog = () => {
    setDialogState(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <ForbiddenContext.Provider value={{ showForbiddenDialog, closeForbiddenDialog }}>
      {children}
      <ForbiddenDialog
        open={dialogState.isOpen}
        onOpenChange={closeForbiddenDialog}
        title={dialogState.title}
        message={dialogState.message}
        countdownDuration={dialogState.countdownDuration}
        redirectUrl={dialogState.redirectUrl}
        buttonText={dialogState.buttonText}
      />
    </ForbiddenContext.Provider>
  );
}

export function useForbidden() {
  return useContext(ForbiddenContext);
}