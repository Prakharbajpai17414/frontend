"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Shield,
  MapPin,
  Brain,
  TrendingUp,
  Users,
  Building2,
  AlertTriangle,
  CheckCircle,
  Clock,
  Filter,
  ArrowLeft,
  Eye,
  Send,
  BarChart3,
  Zap,
  Copy,
  LogOut,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import InteractiveMap from "@/components/interactive-map"
import AuthGuard from "@/components/auth-guard"

interface Issue {
  id: string
  title: string
  category: string
  status: "pending" | "in-progress" | "resolved"
  priority: "low" | "medium" | "high"
  location: string
  reportedDate: string
  description: string
  duplicateCount: number
  aiConfidence: number
  assignedDepartment?: string
  locationAccuracy: "matched" | "mismatched" | "current-only"
}

const mockIssues: Issue[] = [
  {
    id: "1",
    title: "Pothole on Main Street",
    category: "Roads",
    status: "in-progress",
    priority: "high",
    location: "Main St & 5th Ave",
    reportedDate: "2024-01-15",
    description: "Large pothole causing traffic issues",
    duplicateCount: 7,
    aiConfidence: 95,
    assignedDepartment: "Public Works",
    locationAccuracy: "matched",
  },
  {
    id: "2",
    title: "Broken Streetlight",
    category: "Electricity",
    status: "pending",
    priority: "medium",
    location: "Park Avenue",
    reportedDate: "2024-01-18",
    description: "Streetlight not working for 3 days",
    duplicateCount: 3,
    aiConfidence: 87,
    locationAccuracy: "current-only",
  },
  {
    id: "3",
    title: "Water Leak",
    category: "Water",
    status: "pending",
    priority: "high",
    location: "Central District",
    reportedDate: "2024-01-19",
    description: "Major water leak affecting multiple buildings",
    duplicateCount: 12,
    aiConfidence: 98,
    locationAccuracy: "matched",
  },
  {
    id: "4",
    title: "Overflowing Garbage",
    category: "Waste",
    status: "resolved",
    priority: "low",
    location: "Park Area",
    reportedDate: "2024-01-10",
    description: "Garbage bin overflowing",
    duplicateCount: 1,
    aiConfidence: 76,
    assignedDepartment: "Sanitation",
    locationAccuracy: "mismatched",
  },
]

const departments = ["Public Works", "Sanitation", "Utilities", "Parks & Recreation", "Traffic Management"]

const categoryData = [
  { name: "Roads", value: 45, color: "#059669" },
  { name: "Water", value: 23, color: "#ea580c" },
  { name: "Electricity", value: 18, color: "#f97316" },
  { name: "Waste", value: 14, color: "#10b981" },
]

const trendData = [
  { month: "Jan", reported: 120, resolved: 95 },
  { month: "Feb", reported: 135, resolved: 110 },
  { month: "Mar", reported: 98, resolved: 125 },
  { month: "Apr", reported: 156, resolved: 140 },
  { month: "May", reported: 142, resolved: 138 },
  { month: "Jun", reported: 167, resolved: 155 },
]

const priorityColors = {
  low: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
}

const statusColors = {
  pending: "bg-yellow-500",
  "in-progress": "bg-blue-500",
  resolved: "bg-green-500",
}

const locationAccuracyColors = {
  matched: "bg-green-100 text-green-800",
  mismatched: "bg-red-100 text-red-800",
  "current-only": "bg-yellow-100 text-yellow-800",
}

function AdminDashboardContent() {
  const [issues, setIssues] = useState<Issue[]>(mockIssues)
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null)
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [filterPriority, setFilterPriority] = useState<string>("all")
  const router = useRouter()

  const handleSignOut = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  const filteredIssues = issues.filter((issue) => {
    return (
      (filterStatus === "all" || issue.status === filterStatus) &&
      (filterCategory === "all" || issue.category === filterCategory) &&
      (filterPriority === "all" || issue.priority === filterPriority)
    )
  })

  const stats = {
    totalIssues: issues.length,
    pending: issues.filter((i) => i.status === "pending").length,
    inProgress: issues.filter((i) => i.status === "in-progress").length,
    resolved: issues.filter((i) => i.status === "resolved").length,
    highPriority: issues.filter((i) => i.priority === "high").length,
    avgAiConfidence: Math.round(issues.reduce((acc, i) => acc + i.aiConfidence, 0) / issues.length),
  }

  const handleAssignDepartment = (issueId: string, department: string) => {
    setIssues(
      issues.map((issue) =>
        issue.id === issueId ? { ...issue, assignedDepartment: department, status: "in-progress" as const } : issue,
      ),
    )
  }

  const handleUpdateStatus = (issueId: string, status: "pending" | "in-progress" | "resolved") => {
    setIssues(issues.map((issue) => (issue.id === issueId ? { ...issue, status } : issue)))
  }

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
                <div className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center">
                  <Shield className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">Admin Dashboard</h1>
                  <p className="text-xs text-muted-foreground">AI-Powered Issue Management</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="flex items-center">
                <Brain className="h-3 w-3 mr-1" />
                AI Active
              </Badge>
              <Badge variant="secondary">94% Confidence</Badge>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Issues</p>
                  <p className="text-2xl font-bold">{stats.totalIssues}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Resolved</p>
                  <p className="text-2xl font-bold text-green-600">{stats.resolved}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">High Priority</p>
                  <p className="text-2xl font-bold text-red-600">{stats.highPriority}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">AI Confidence</p>
                  <p className="text-2xl font-bold text-primary">{stats.avgAiConfidence}%</p>
                </div>
                <Brain className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="issues" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="issues">Issue Management</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="map">Live Map</TabsTrigger>
          </TabsList>

          <TabsContent value="issues" className="space-y-6">
            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="h-5 w-5 mr-2" />
                  Filters & AI Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Roads">Roads</SelectItem>
                      <SelectItem value="Water">Water</SelectItem>
                      <SelectItem value="Electricity">Electricity</SelectItem>
                      <SelectItem value="Waste">Waste</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterPriority} onValueChange={setFilterPriority}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priorities</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setFilterStatus("all")
                      setFilterCategory("all")
                      setFilterPriority("all")
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Issues List */}
            <div className="space-y-4">
              {filteredIssues.map((issue) => (
                <Card key={issue.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <CardTitle className="text-lg">{issue.title}</CardTitle>
                          {issue.duplicateCount > 1 && (
                            <Badge variant="outline" className="flex items-center">
                              <Copy className="h-3 w-3 mr-1" />
                              {issue.duplicateCount} reports
                            </Badge>
                          )}
                          <Badge variant="outline" className="flex items-center">
                            <Brain className="h-3 w-3 mr-1" />
                            {issue.aiConfidence}% AI
                          </Badge>
                        </div>
                        <CardDescription className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {issue.location}
                          <Badge className={`ml-2 ${locationAccuracyColors[issue.locationAccuracy]}`} variant="outline">
                            {issue.locationAccuracy.replace("-", " ")}
                          </Badge>
                        </CardDescription>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={priorityColors[issue.priority]}>{issue.priority}</Badge>
                        <Badge variant="outline">{issue.category}</Badge>
                        <div className={`w-2 h-2 rounded-full ${statusColors[issue.status]}`} />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{issue.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-muted-foreground">Reported: {issue.reportedDate}</span>
                        {issue.assignedDepartment && (
                          <Badge variant="secondary">
                            <Building2 className="h-3 w-3 mr-1" />
                            {issue.assignedDepartment}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setSelectedIssue(issue)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>{issue.title}</DialogTitle>
                              <DialogDescription>Issue Management & Assignment</DialogDescription>
                            </DialogHeader>
                            {selectedIssue && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <label className="text-sm font-medium">Assign Department</label>
                                    <Select
                                      value={selectedIssue.assignedDepartment || ""}
                                      onValueChange={(dept) => handleAssignDepartment(selectedIssue.id, dept)}
                                    >
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select department" />
                                      </SelectTrigger>
                                      <SelectContent>
                                        {departments.map((dept) => (
                                          <SelectItem key={dept} value={dept}>
                                            {dept}
                                          </SelectItem>
                                        ))}
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium">Update Status</label>
                                    <Select
                                      value={selectedIssue.status}
                                      onValueChange={(status) => handleUpdateStatus(selectedIssue.id, status as any)}
                                    >
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="pending">Pending</SelectItem>
                                        <SelectItem value="in-progress">In Progress</SelectItem>
                                        <SelectItem value="resolved">Resolved</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <h4 className="font-medium">AI Analysis</h4>
                                  <div className="bg-muted p-3 rounded-lg">
                                    <p className="text-sm">
                                      <strong>Duplicate Detection:</strong> {selectedIssue.duplicateCount} similar
                                      reports found
                                    </p>
                                    <p className="text-sm">
                                      <strong>Priority Recommendation:</strong> {selectedIssue.priority} priority based
                                      on report frequency
                                    </p>
                                    <p className="text-sm">
                                      <strong>Location Accuracy:</strong>{" "}
                                      {selectedIssue.locationAccuracy.replace("-", " ")}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                        {!issue.assignedDepartment && (
                          <Button size="sm">
                            <Send className="h-4 w-4 mr-2" />
                            Assign
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Issue Trends
                  </CardTitle>
                  <CardDescription>Monthly reporting and resolution trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="reported" fill="#059669" name="Reported" />
                      <Bar dataKey="resolved" fill="#ea580c" name="Resolved" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Category Distribution</CardTitle>
                  <CardDescription>Issues by category type</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Zap className="h-5 w-5 mr-2" />
                  AI Performance Metrics
                </CardTitle>
                <CardDescription>Artificial intelligence system performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">94%</div>
                    <div className="text-sm text-muted-foreground">Duplicate Detection Accuracy</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-secondary mb-2">87%</div>
                    <div className="text-sm text-muted-foreground">Priority Assignment Accuracy</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-accent mb-2">156</div>
                    <div className="text-sm text-muted-foreground">Issues Auto-Routed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">23%</div>
                    <div className="text-sm text-muted-foreground">Processing Time Reduction</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="map" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Live Issue Map
                </CardTitle>
                <CardDescription>Real-time visualization of all reported issues with AI clustering</CardDescription>
              </CardHeader>
              <CardContent>
                <InteractiveMap
                  issues={issues.map((issue) => ({
                    id: issue.id,
                    title: issue.title,
                    category: issue.category,
                    status: issue.status,
                    priority: issue.priority,
                    location: {
                      lat: 40.7128 + (Math.random() - 0.5) * 0.1,
                      lng: -74.006 + (Math.random() - 0.5) * 0.1,
                      address: issue.location,
                    },
                    duplicateCount: issue.duplicateCount,
                    reportedDate: issue.reportedDate,
                  }))}
                  onIssueClick={(issue) => {
                    const fullIssue = issues.find((i) => i.id === issue.id)
                    if (fullIssue) setSelectedIssue(fullIssue)
                  }}
                  showFilters={true}
                  height="h-96"
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  return (
    <AuthGuard allowedRoles={["admin"]}>
      <AdminDashboardContent />
    </AuthGuard>
  )
}
