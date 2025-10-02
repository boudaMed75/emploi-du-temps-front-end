import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import { getPromotionById } from "../../../api/apiServices/adminServices/promotionService";
import PromotionHeader from "./components/PromotionHeader";
import PromotionModules from "./components/PromotionModules";
import PromotionClasses from "./components/PromotionClasses";
import PromotionInscriptions from "./components/PromotionInscriptions";

const PromotionDetails = () => {
  const { id } = useParams();
  const [promotion, setPromotion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPromotionDetails = async () => {
    setLoading(true);
    try {
      const data = await getPromotionById(id);
      console.log("Promotion data:", data);
      setPromotion(data);
    } catch (err) {
      setError("Erreur lors du chargement de la promotion");
      toast.error("Erreur lors du chargement de la promotion");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchPromotionDetails();
    }
  }, [id]);

  if (loading) return <div className="p-4 text-center">Chargement des détails de la promotion...</div>;
  if (error) return <div className="p-4 text-center text-destructive">{error}</div>;
  if (!promotion) return <div className="p-4 text-center">Promotion non trouvée</div>;

  return (
    <div className="container mx-auto py-6 px-4 space-y-6">
      <PromotionHeader promotion={promotion} />
      <PromotionModules promotion={promotion} />
      <PromotionClasses promotionId={promotion.id} />
      <PromotionInscriptions promotionId={promotion.id} />
    </div>
  );
};

export default PromotionDetails;