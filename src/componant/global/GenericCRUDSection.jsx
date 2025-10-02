import { useEffect, useState } from 'react';
import { motion } from "framer-motion";
import { rowVariants,cellVariants } from '../../animations/montionsVariants';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Pagination, PaginationContent, PaginationItem, PaginationPrevious, PaginationNext, PaginationEllipsis } from "@/components/ui/pagination";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Search, X, RefreshCw } from "lucide-react";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";

export default function GenericCRUDSection({
  id,
  title,
  columns,
  fetchDataFunction,
  searchFilters,
  resetFilters,
  handleInputSearchChange,
  RowComponent,
  initialData = { 
    content: [], 
    totalPages: 0,
    totalElements: 0,
    empty: true
  },
  customSearchInputs = {},
  statusOptions = [],
  refreshButton = true,
  searchButton = true
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showSearch, setShowSearch] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [data, setData] = useState(initialData);

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await fetchDataFunction(id, {...searchFilters, page: currentPage});
      setData(response);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [searchFilters, currentPage]);

  const onPageChange = (page) => setCurrentPage(page);

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="p-4 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">
            Erreur: {error}
          </div>
        )}

        <div className="space-y-4">
          <div className="flex flex-col md:flex-row gap-2 justify-between items-start md:items-center">
            <div className="flex flex-col md:flex-row gap-2 w-full">
              {showSearch && searchButton && (
                <Button variant="outline" onClick={loadData}>
                  <Search className="h-4 w-4" />
                </Button>
              )}
              
              {searchButton && (
                <Button 
                  variant="outline" 
                  onClick={() => setShowSearch(!showSearch)}
                >
                  {!showSearch ? (
                    <>
                      <Search className="h-4 w-4 mr-2" />
                      Rechercher
                    </>
                  ) : (
                    <>
                      <X className="h-4 w-4 mr-2" />
                      Fermer
                    </>
                  )}
                </Button>
              )}

              {refreshButton && (
                <Button variant="outline" onClick={loadData}>
                  <RefreshCw className="h-4 w-4" />
                </Button>
              )}

              {statusOptions.length > 0 && (
                <Select 
                  onValueChange={(value) => handleInputSearchChange({ target: { name: "status", value } })}
                  value={searchFilters.status || ""}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Statut" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((column, index) => (
                  <TableHead key={index}>{column}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {showSearch && (
                <motion.tr
                  key="search-row"
                  variants={rowVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.3 }}
                >
                  {columns.map((column, index) => {
                    const customInput = customSearchInputs[column];
                    const fieldName = customInput?.name || column.toLowerCase().replace(/\s+/g, '_');
                    
                    return (
                      <motion.td
                        key={index}
                        variants={cellVariants}
                      >
                        {customInput ? (
                          customInput.render ? (
                            customInput.render({
                              value: searchFilters[fieldName] || "",
                              onChange: handleInputSearchChange,
                              name: fieldName
                            })
                          ) : (
                            <Input
                              name={fieldName}
                              value={searchFilters[fieldName] || ""}
                              onChange={handleInputSearchChange}
                              placeholder={`Filtrer ${column}`}
                            />
                          )
                        ) : (
                          <Input
                            name={fieldName}
                            value={searchFilters[fieldName] || ""}
                            onChange={handleInputSearchChange}
                            placeholder={`Filtrer ${column}`}
                          />
                        )}
                      </motion.td>
                    );
                  })}
                </motion.tr>
              )}

              {loading ? (
                <TableRow>
                  <TableCell colSpan={columns.length} className="text-center py-4">
                    Chargement en cours...
                  </TableCell>
                </TableRow>
              ) : data.empty ? (
                <TableRow>
                  <TableCell colSpan={columns.length} className="text-center py-4">
                    Aucun élément trouvé
                  </TableCell>
                </TableRow>
              ) : (
                data.content.map((item) => (
                  <RowComponent
                    key={item.id} 
                    el={item}
                  />
                ))
              )}
            </TableBody>
          </Table>
          
          {!loading && data.totalPages > 1 && (
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious 
                    href="#" 
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage > 0) onPageChange(currentPage - 1);
                    }}
                  />
                </PaginationItem>
                
                {Array.from({ length: Math.min(5, data.totalPages) }, (_, i) => {
                  let pageNum;
                  if (data.totalPages <= 5) {
                    pageNum = i;
                  } else if (currentPage <= 2) {
                    pageNum = i;
                  } else if (currentPage >= data.totalPages - 3) {
                    pageNum = data.totalPages - 5 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <PaginationItem key={pageNum}>
                      <Button
                        variant={currentPage === pageNum ? "default" : "ghost"}
                        onClick={() => onPageChange(pageNum)}
                      >
                        {pageNum + 1}
                      </Button>
                    </PaginationItem>
                  );
                })}

                {data.totalPages > 5 && currentPage < data.totalPages - 3 && (
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                )}

                <PaginationItem>
                  <PaginationNext 
                    href="#" 
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage < data.totalPages - 1) onPageChange(currentPage + 1);
                    }}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>
      </CardContent>
    </Card>
  );
}