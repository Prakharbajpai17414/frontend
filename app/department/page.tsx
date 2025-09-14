"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Building2,
  ArrowLeft,
  Target,
  LogOut,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
  Calendar,
  MapPin,
  Camera,
  FileText,
  Award,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import AuthGuard from "@/components/auth-guard"
import InteractiveMap from "@/components/interactive-map"

interface DepartmentTask {
  id: string
  title: string
  description: string
  priority: "high" | "medium" | "low"
  status: "assigned" | "in-progress" | "completed" | "verified"
  assignedTo: string
  dueDate: string
  location: {
    lat: number
    lng: number
    address: string
  }
  category: string
  reportedBy: string
  reportedDate: string
  completionProof?: {
    photos: string[]
    notes: string
    completedDate: string
  }
  estimatedHours: number
  actualHours?: number
}

interface TeamMember {
  id: string
  name: string
  role: string
  tasksAssigned: number
  tasksCompleted: number
  efficiency: number
}

const mockTasks: DepartmentTask[] = [
  {
    id: "TASK-001",
    title: "Fix Pothole on Main Street",
    description: "Large pothole causing traffic issues near intersection",
    priority: "high",
    status: "assigned",
    assignedTo: "Mike Johnson",
    dueDate: "2024-01-20",
    location: { lat: 40.7128, lng: -74.006, address: "123 Main Street" },
    category: "Road Maintenance",
    reportedBy: "Sarah Wilson",
    reportedDate: "2024-01-15",
    estimatedHours: 4,
  },
  {
    id: "TASK-002",
    title: "Clean Storm Drain",
    description: "Blocked storm drain causing flooding during rain",
    priority: "medium",
    status: "in-progress",
    assignedTo: "Tom Davis",
    dueDate: "2024-01-18",
    location: { lat: 40.7589, lng: -73.9851, address: "456 Oak Avenue" },
    category: "Drainage",
    reportedBy: "John Smith",
    reportedDate: "2024-01-12",
    estimatedHours: 2,
    actualHours: 1.5,
  },
  {
    id: "TASK-003",
    title: "Remove Fallen Tree",
    description: "Tree blocking sidewalk after storm",
    priority: "high",
    status: "completed",
    assignedTo: "Lisa Brown",
    dueDate: "2024-01-16",
    location: { lat: 40.7505, lng: -73.9934, address: "789 Pine Street" },
    category: "Tree Maintenance",
    reportedBy: "Mike Chen",
    reportedDate: "2024-01-14",
    estimatedHours: 3,
    actualHours: 2.5,
    completionProof: {
      photos: ["/clean-garbage-area-after-completion.jpg"],
      notes: "Tree removed and debris cleared. Sidewalk is now safe for pedestrians.",
      completedDate: "2024-01-16",
    },
  },
  {
    id: "TASK-004",
    title: "Repair Streetlight",
    description: "Broken streetlight creating safety hazard",
    priority: "medium",
    status: "verified",
    assignedTo: "Alex Wilson",
    dueDate: "2024-01-17",
    location: { lat: 40.7282, lng: -73.7949, address: "321 Elm Street" },
    category: "Lighting",
    reportedBy: "Emma Davis",
    reportedDate: "2024-01-13",
    estimatedHours: 2,
    actualHours: 1.8,
    completionProof: {
      photos: ["/clean-garbage-area-after-completion.jpg"],
      notes: "Streetlight repaired and tested. Full functionality restored.",
      completedDate: "2024-01-17",
    },
  },
]

const mockTeamMembers: TeamMember[] = [
  { id: "1", name: "Mike Johnson", role: "Senior Technician", tasksAssigned: 8, tasksCompleted: 6, efficiency: 92 },
  { id: "2", name: "Tom Davis", role: "Maintenance Worker", tasksAssigned: 6, tasksCompleted: 5, efficiency: 88 },
  { id: "3", name: "Lisa Brown", role: "Tree Specialist", tasksAssigned: 4, tasksCompleted: 4, efficiency: 95 },
  { id: "4", name: "Alex Wilson", role: "Electrician", tasksAssigned: 5, tasksCompleted: 4, efficiency: 90 },
]

function DepartmentDashboardContent() {
  const [selectedTask, setSelectedTask] = useState<DepartmentTask | null>(null)
  const [activeTab, setActiveTab] = useState("tasks")
  const router = useRouter()

  const handleSignOut = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "assigned":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "in-progress":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "verified":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const completedTasks = mockTasks.filter((task) => task.status === "completed" || task.status === "verified").length
  const totalTasks = mockTasks.length
  const completionRate = Math.round((completedTasks / totalTasks) * 100)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-accent-foreground" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">Department Panel</h1>
                  <p className="text-xs text-muted-foreground">Public Works Department</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="flex items-center">
                <Target className="h-3 w-3 mr-1" />
                {completedTasks}/{totalTasks} Completed
              </Badge>
              <Badge variant="secondary">Team Lead: John Smith</Badge>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Tasks</p>
                  <p className="text-2xl font-bold text-foreground">
                    {mockTasks.filter((t) => t.status !== "completed" && t.status !== "verified").length}
                  </p>
                </div>
                <Clock className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Completed</p>
                  <p className="text-2xl font-bold text-foreground">{completedTasks}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">High Priority</p>
                  <p className="text-2xl font-bold text-foreground">
                    {mockTasks.filter((t) => t.priority === "high").length}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Team Members</p>
                  <p className="text-2xl font-bold text-foreground">{mockTeamMembers.length}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="tasks">Task Management</TabsTrigger>
            <TabsTrigger value="map">Location View</TabsTrigger>
            <TabsTrigger value="team">Team Performance</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Task Management Tab */}
          <TabsContent value="tasks" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Task List */}
              <div className="lg:col-span-2 space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Assigned Tasks</CardTitle>
                    <CardDescription>Manage and track department tasks</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {mockTasks.map((task) => (
                      <div
                        key={task.id}
                        className="p-4 border rounded-lg hover:bg-accent/50 cursor-pointer transition-colors"
                        onClick={() => setSelectedTask(task)}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{task.title}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{task.description}</p>
                            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              <span>{task.location.address}</span>
                              <Calendar className="h-3 w-3 ml-2" />
                              <span>Due: {task.dueDate}</span>
                            </div>
                          </div>
                          <div className="flex flex-col items-end space-y-1">
                            <Badge className={getPriorityColor(task.priority)}>{task.priority}</Badge>
                            <Badge className={getStatusColor(task.status)}>{task.status}</Badge>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Assigned to: {task.assignedTo}</span>
                          <span>{task.estimatedHours}h estimated</span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Task Details */}
              <div className="space-y-4">
                {selectedTask ? (
                  <Card>
                    <CardHeader>
                      <CardTitle>Task Details</CardTitle>
                      <CardDescription>{selectedTask.id}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h3 className="font-semibold mb-2">{selectedTask.title}</h3>
                        <p className="text-sm text-muted-foreground mb-4">{selectedTask.description}</p>

                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Priority:</span>
                            <Badge className={getPriorityColor(selectedTask.priority)}>{selectedTask.priority}</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Status:</span>
                            <Badge className={getStatusColor(selectedTask.status)}>{selectedTask.status}</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Assigned to:</span>
                            <span>{selectedTask.assignedTo}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Due Date:</span>
                            <span>{selectedTask.dueDate}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Category:</span>
                            <span>{selectedTask.category}</span>
                          </div>
                        </div>
                      </div>

                      {selectedTask.completionProof && (
                        <div className="border-t pt-4">
                          <h4 className="font-semibold mb-2">Completion Proof</h4>
                          <div className="space-y-2">
                            <img
                              src={selectedTask.completionProof.photos[0] || "/placeholder.svg"}
                              alt="Completion proof"
                              className="w-full h-32 object-cover rounded-lg"
                            />
                            <p className="text-sm text-muted-foreground">{selectedTask.completionProof.notes}</p>
                            <p className="text-xs text-muted-foreground">
                              Completed: {selectedTask.completionProof.completedDate}
                            </p>
                          </div>
                        </div>
                      )}

                      {selectedTask.status === "completed" && !selectedTask.completionProof && (
                        <div className="border-t pt-4">
                          <h4 className="font-semibold mb-2">Upload Completion Proof</h4>
                          <div className="space-y-2">
                            <Button variant="outline" className="w-full bg-transparent">
                              <Camera className="h-4 w-4 mr-2" />
                              Add Photos
                            </Button>
                            <Button variant="outline" className="w-full bg-transparent">
                              <FileText className="h-4 w-4 mr-2" />
                              Add Notes
                            </Button>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardContent className="p-6 text-center">
                      <p className="text-muted-foreground">Select a task to view details</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Map View Tab */}
          <TabsContent value="map">
            <Card>
              <CardHeader>
                <CardTitle>Task Locations</CardTitle>
                <CardDescription>Geographic view of all assigned tasks</CardDescription>
              </CardHeader>
              <CardContent>
                <InteractiveMap
                  issues={mockTasks.map((task) => ({
                    id: task.id,
                    title: task.title,
                    description: task.description,
                    location: task.location,
                    status: task.status,
                    priority: task.priority,
                    category: task.category,
                    reportedDate: task.reportedDate,
                    reportedBy: task.reportedBy,
                  }))}
                  userRole="department"
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Team Performance Tab */}
          <TabsContent value="team" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Team Performance</CardTitle>
                <CardDescription>Track team member productivity and efficiency</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockTeamMembers.map((member) => (
                    <div key={member.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h3 className="font-semibold">{member.name}</h3>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                        </div>
                        <Badge variant="outline" className="flex items-center">
                          <Award className="h-3 w-3 mr-1" />
                          {member.efficiency}% Efficiency
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Tasks Assigned:</span>
                          <span className="ml-2 font-medium">{member.tasksAssigned}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Tasks Completed:</span>
                          <span className="ml-2 font-medium">{member.tasksCompleted}</span>
                        </div>
                      </div>
                      <div className="mt-2">
                        <Progress value={(member.tasksCompleted / member.tasksAssigned) * 100} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Department Metrics</CardTitle>
                  <CardDescription>Key performance indicators</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Completion Rate</span>
                    <span className="font-semibold">{completionRate}%</span>
                  </div>
                  <Progress value={completionRate} className="h-2" />

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Average Response Time</span>
                    <span className="font-semibold">2.3 hours</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Team Efficiency</span>
                    <span className="font-semibold">91%</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Task Categories</CardTitle>
                  <CardDescription>Distribution by type</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Road Maintenance</span>
                    <Badge variant="outline">1 task</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Drainage</span>
                    <Badge variant="outline">1 task</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Tree Maintenance</span>
                    <Badge variant="outline">1 task</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Lighting</span>
                    <Badge variant="outline">1 task</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

export default function DepartmentDashboard() {
  return (
    <AuthGuard allowedRoles={["department"]}>
      <DepartmentDashboardContent />
    </AuthGuard>
  )
}
