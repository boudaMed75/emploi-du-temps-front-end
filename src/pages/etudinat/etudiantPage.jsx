import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Calendar } from '@/components/ui/calendar';
import { format, isSameDay } from 'date-fns';
import { fr } from 'date-fns/locale';
import { getMyDetails } from '../../api/apiServices/etudiantServices/etudiantProfileService';

export default function EtudiantDashboard() {
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        const data = await getMyDetails();
        setStudentData(data);
      } catch (err) {
        console.error("Erreur lors de la récupération des données de l'étudiant:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentData();
  }, []);

  const isPresenceDay = (date) => studentData?.presences?.some(d => isSameDay(date, new Date(d))) || false;
  const isAbsenceDay = (date) => studentData?.absences?.some(d => isSameDay(date, new Date(d))) || false;
  const isExamDay = (date) => studentData?.exams?.some(d => isSameDay(date, new Date(d))) || false;

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="text-center py-12 text-red-600">Erreur: {error}</div>;
  }
  
  if (!studentData) {
    return <div className="text-center py-12">Impossible de charger les données de l'étudiant.</div>;
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <h1 className="text-3xl font-bold">Mon Espace Étudiant</h1>
      
      <Card>
        <CardHeader className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={studentData.avatarUrl} />
            <AvatarFallback>
              {studentData.prenom?.[0]}{studentData.nom?.[0]}
            </AvatarFallback>
          </Avatar>
          <div className="text-center md:text-left">
            <CardTitle>{studentData.prenom} {studentData.nom}</CardTitle>
            <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-2">
              <Badge variant="outline">{studentData.filiereNom}</Badge>
              <Badge variant="outline">{studentData.promotionCode}</Badge>
              <Badge>Année: {studentData.anneeUniversitaire}</Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Résultats Académiques</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span>Moyenne Générale:</span>
                <span className="font-bold text-2xl text-blue-600">{studentData.averageGrade?.toFixed(2) || 'N/A'}</span>
              </div>
              <p className="text-sm text-gray-500">Dernières notes :</p>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Module</TableHead>
                    <TableHead className="text-right">Note</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {studentData.latestGrades?.map((grade, index) => (
                    <TableRow key={index}>
                      <TableCell>{grade.module}</TableCell>
                      <TableCell className="text-right font-medium">{grade.note.toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Mon Calendrier</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row gap-6">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
              locale={fr}
              modifiers={{
                presence: isPresenceDay,
                absence: isAbsenceDay,
                exam: isExamDay,
              }}
              modifiersStyles={{
                presence: { backgroundColor: '#DCFCE7', color: '#166534' },
                absence: { backgroundColor: '#FEE2E2', color: '#991B1B' },
                exam: { backgroundColor: '#DBEAFE', color: '#1E40AF', fontWeight: 'bold' },
              }}
            />
            <div className="flex-grow space-y-4">
              <h3 className="font-medium">Légende & Assiduité</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center"><span className="w-4 h-4 rounded-full bg-green-200 mr-2"></span>Présence</li>
                <li className="flex items-center"><span className="w-4 h-4 rounded-full bg-red-200 mr-2"></span>Absence</li>
                <li className="flex items-center"><span className="w-4 h-4 rounded-full bg-blue-200 mr-2"></span>Examen</li>
              </ul>
              <div className="flex justify-around text-center border-t pt-4">
                <div>
                  <p className="text-2xl font-bold text-green-600">{studentData.presences?.length || 0}</p>
                  <p className="text-sm text-gray-500">Jours de présence</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-600">{studentData.absences?.length || 0}</p>
                  <p className="text-sm text-gray-500">Jours d'absence</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}