import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function ForbiddenDialog({ 
  open,
  title = "Accès refusé",
  message = "Vous n'êtes pas autorisé à accéder à ce service.",
  countdownDuration = 600, // 10 minutes en secondes par défaut
  redirectUrl = "/login",
  buttonText = "Se connecter maintenant"
}) {
  const [countdown, setCountdown] = useState(countdownDuration);

  useEffect(() => {
    if (open) {
      setCountdown(countdownDuration); // Réinitialiser le compte à rebours quand le dialog s'ouvre
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            window.location.href = redirectUrl;
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [open, countdownDuration, redirectUrl]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}> {/* Empêche la fermeture */}
      <DialogContent className="sm:max-w-md" onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p>{message}</p>
          <p>
            Redirection vers la page de connexion dans:{" "}
            <span className="font-bold">{formatTime(countdown)}</span>
          </p>
          <div className="flex justify-end">
            <Button
              onClick={() => {
                window.location.href = redirectUrl;
              }}
            >
              {buttonText}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}