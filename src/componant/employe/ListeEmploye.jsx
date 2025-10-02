import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { rowVariants, cellVariants } from "../../animations/montionsVariants";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { Pencil, Trash2 } from "lucide-react";

export default function ListeEmployes({ el }) {
  const navigate = useNavigate();

  const handleRowClick = () => {
    const currentPath = window.location.pathname;
    const newPath = currentPath.endsWith("/")
      ? `${currentPath}${el.id}`
      : `${currentPath}/${el.id}`;
    navigate(newPath);
  };

  return (
    <motion.tr
      className="hover:bg-muted/50 cursor-pointer"
      variants={rowVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={{ duration: 0.3 }}
      onClick={handleRowClick}
    >
      <motion.td
        className="font-medium"
        variants={cellVariants}
      >
        {el.id}
      </motion.td>

      <motion.td variants={cellVariants}>
        {el.nom}
      </motion.td>

      <motion.td variants={cellVariants}>
        {el.prenom}
      </motion.td>

      <motion.td variants={cellVariants}>
        {el.email}
      </motion.td>

      <motion.td className="flex items-center gap-2" variants={cellVariants}>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 text-primary hover:text-primary"
          onClick={(e) => {
            e.stopPropagation();
            // Handle edit logic here
          }}
        >
          <Pencil className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
          onClick={(e) => {
            e.stopPropagation();
            // Handle delete logic here
          }}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </motion.td>
    </motion.tr>
  );
}