import { useEffect, useState } from 'react'

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'
import { Calendar } from '@/components/ui/calendar'
import { format, isSameDay } from 'date-fns'
import { fr } from 'date-fns/locale'

export default function EmployeeDashboard() {

  const [employeeData, setEmployeeData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState(new Date())

  useEffect(() => {
    const fetchEmployeeData = async () => {
      try {
        // Simuler un appel API
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Données mockées - remplacer par un appel API réel
        const mockData = {
          id: 'emp-123',
          fullName: `bouda med`,
          avatarUrl: '/avatars/employee.jpg',
          position: 'Infirmier(e) en chef',
          department: 'Soins intensifs',
          salary: 45000,
          hireDate: '2020-06-15',
          workedDays: ['2023-11-01', '2023-11-02', '2023-11-05', '2023-11-06'],
          leaveDays: ['2023-11-03', '2023-11-04', '2023-11-12']
        }
        
        setEmployeeData(mockData)
      } catch (error) {
        console.error('Error fetching employee data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEmployeeData()
  }, [])

  const isWorkDay = (date) => {
    if (!employeeData) return false
    return employeeData.workedDays.some(d => isSameDay(date, new Date(d)))
  }

  const isLeaveDay = (date) => {
    if (!employeeData) return false
    return employeeData.leaveDays.some(d => isSameDay(date, new Date(d)))
  }

  const dayClassName = (date) => {
    if (isWorkDay(date)) return 'bg-green-100 text-green-800'
    if (isLeaveDay(date)) return 'bg-red-100 text-red-800'
    return ''
  }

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
    )
  }

  if (!employeeData) {
    return <div className="text-center py-12">Impossible de charger les données de l'employé</div>
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Mon Espace Personnel</h1>
      
      {/* Carte de profil */}
      <Card>
        <CardHeader className="flex flex-row items-center space-x-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={employeeData.avatarUrl} />
            <AvatarFallback>
              {employeeData.fullName.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle>{employeeData.fullName}</CardTitle>
            <div className="flex flex-wrap gap-2 mt-2">
              <Badge variant="outline">{employeeData.position}</Badge>
              <Badge variant="outline">{employeeData.department}</Badge>
              <Badge>
                Employé depuis {format(new Date(employeeData.hireDate), 'MMMM yyyy', { locale: fr })}
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Grille d'informations */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Carte Salaire */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Rémunération</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Salaire mensuel brut:</span>
                <span className="font-medium">
                  {new Intl.NumberFormat('fr-FR', { 
                    style: 'currency', 
                    currency: 'EUR' 
                  }).format(employeeData.salary)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Salaire net estimé:</span>
                <span className="font-medium">
                  {new Intl.NumberFormat('fr-FR', { 
                    style: 'currency', 
                    currency: 'EUR' 
                  }).format(employeeData.salary * 0.75)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Carte Jours travaillés */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Activité récente</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mois</TableHead>
                  <TableHead>Jours travaillés</TableHead>
                  <TableHead>Congés</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>{format(new Date(), 'MMMM yyyy', { locale: fr })}</TableCell>
                  <TableCell>{employeeData.workedDays.length}</TableCell>
                  <TableCell>{employeeData.leaveDays.length}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Calendrier */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Calendrier</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
              modifiers={{
                worked: (date) => isWorkDay(date),
                leave: (date) => isLeaveDay(date),
              }}
              modifiersStyles={{
                worked: {
                  backgroundColor: '#DCFCE7',
                  color: '#166534',
                },
                leave: {
                  backgroundColor: '#FEE2E2',
                  color: '#991B1B',
                },
              }}
              locale={fr}
            />
          </CardContent>
        </Card>
      </div>

      {/* Détails des jours */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Détails des jours</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium mb-2">Jours travaillés</h3>
              <ul className="space-y-1">
                {employeeData.workedDays.map((day, index) => (
                  <li key={index} className="flex items-center">
                    <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                    {format(new Date(day), 'EEEE d MMMM yyyy', { locale: fr })}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-2">Jours de congé</h3>
              <ul className="space-y-1">
                {employeeData.leaveDays.map((day, index) => (
                  <li key={index} className="flex items-center">
                    <span className="inline-block w-2 h-2 rounded-full bg-red-500 mr-2"></span>
                    {format(new Date(day), 'EEEE d MMMM yyyy', { locale: fr })}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}