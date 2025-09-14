"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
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
import { Progress } from "@/components/ui/progress"
import {
  MapPin,
  Camera,
  Plus,
  Clock,
  CheckCircle,
  AlertTriangle,
  Navigation,
  Star,
  TrendingUp,
  Users,
  ArrowLeft,
  LogOut,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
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
  image?: string
  progress: number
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
    progress: 65,
  },
  {
    id: "2",
    title: "Broken Streetlight",
    category: "Electricity",
    status: "resolved",
    priority: "medium",
    location: "Park Avenue",
    reportedDate: "2024-01-10",
    description: "Streetlight not working for 3 days",
    progress: 100,
  },
  {
    id: "3",
    title: "Overflowing Garbage Bin",
    category: "Waste",
    status: "pending",
    priority: "low",
    location: "Central Park",
    reportedDate: "2024-01-18",
    description: "Garbage bin overflowing, attracting pests",
    progress: 0,
  },
]

const categories = ["Roads", "Water", "Electricity", "Waste", "Parks", "Traffic", "Other"]

const statusColors = {
  pending: "bg-yellow-500",
  "in-progress": "bg-blue-500",
  resolved: "bg-green-500",
}

const priorityColors = {
  low: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
}

function CitizenDashboardContent() {
  const [issues, setIssues] = useState<Issue[]>(mockIssues)
  const [isReportDialogOpen, setIsReportDialogOpen] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [reportForm, setReportForm] = useState({
    title: "",
    category: "",
    description: "",
    image: null as File | null,
  })
  const router = useRouter()

  const stats = {
    totalReported: issues.length,
    resolved: issues.filter((i) => i.status === "resolved").length,
    inProgress: issues.filter((i) => i.status === "in-progress").length,
    pending: issues.filter((i) => i.status === "pending").length,
  }

  const handleSignOut = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  const handleLocationDetection = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setSelectedLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          console.error("Error getting location:", error)
        },
      )
    }
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setReportForm({ ...reportForm, image: file })
    }
  }

  const handleSubmitReport = () => {
    if (reportForm.title && reportForm.category && reportForm.description) {
      const newIssue: Issue = {
        id: Date.now().toString(),
        title: reportForm.title,
        category: reportForm.category,
        status: "pending",
        priority: "medium",
        location: selectedLocation
          ? `${selectedLocation.lat.toFixed(4)}, ${selectedLocation.lng.toFixed(4)}`
          : "Location not set",
        reportedDate: new Date().toISOString().split("T")[0],
        description: reportForm.description,
        progress: 0,
      }
      setIssues([newIssue, ...issues])
      setReportForm({ title: "", category: "", description: "", image: null })
      setSelectedLocation(null)
      setIsReportDialogOpen(false)
    }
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
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">Citizen Portal</h1>
                  <p className="text-xs text-muted-foreground">Report & Track Issues</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Dialog open={isReportDialogOpen} onOpenChange={setIsReportDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-primary hover:bg-primary/90">
                    <Plus className="h-4 w-4 mr-2" />
                    Report Issue
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Report New Issue</DialogTitle>
                    <DialogDescription>Help improve your community by reporting civic issues.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Issue Title</label>
                      <Input
                        placeholder="Brief description of the issue"
                        value={reportForm.title}
                        onChange={(e) => setReportForm({ ...reportForm, title: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Category</label>
                      <Select
                        value={reportForm.category}
                        onValueChange={(value) => setReportForm({ ...reportForm, category: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Location</label>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleLocationDetection}
                          className="flex-1 bg-transparent"
                        >
                          <Navigation className="h-4 w-4 mr-2" />
                          Detect Location
                        </Button>
                        {selectedLocation && (
                          <Badge variant="secondary" className="px-2 py-1">
                            <MapPin className="h-3 w-3 mr-1" />
                            Located
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Photo (Optional)</label>
                      <div className="flex items-center space-x-2">
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                          id="image-upload"
                        />
                        <label htmlFor="image-upload">
                          <Button variant="outline" size="sm" asChild>
                            <span>
                              <Camera className="h-4 w-4 mr-2" />
                              {reportForm.image ? "Change Photo" : "Add Photo"}
                            </span>
                          </Button>
                        </label>
                        {reportForm.image && <Badge variant="secondary">{reportForm.image.name}</Badge>}
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Description</label>
                      <Textarea
                        placeholder="Provide more details about the issue"
                        value={reportForm.description}
                        onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                        rows={3}
                      />
                    </div>
                    <Button onClick={handleSubmitReport} className="w-full">
                      Submit Report
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Reported</p>
                  <p className="text-2xl font-bold">{stats.totalReported}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary" />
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
                  <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
                </div>
                <Clock className="h-8 w-8 text-blue-600" />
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
                <AlertTriangle className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="map" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="map">Interactive Map</TabsTrigger>
            <TabsTrigger value="issues">My Issues</TabsTrigger>
          </TabsList>

          <TabsContent value="map" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Community Issues Map
                </CardTitle>
                <CardDescription>View all reported issues in your area with real-time status updates</CardDescription>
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
                    reportedDate: issue.reportedDate,
                  }))}
                  showFilters={true}
                  height="h-96"
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="issues" className="space-y-6">
            <div className="space-y-4">
              {issues.map((issue) => (
                <Card key={issue.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{issue.title}</CardTitle>
                        <CardDescription className="flex items-center mt-1">
                          <MapPin className="h-4 w-4 mr-1" />
                          {issue.location}
                        </CardDescription>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={priorityColors[issue.priority]}>{issue.priority}</Badge>
                        <Badge variant="outline">{issue.category}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{issue.description}</p>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{issue.progress}%</span>
                      </div>
                      <Progress value={issue.progress} className="h-2" />
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${statusColors[issue.status]}`} />
                          <span className="text-sm capitalize text-muted-foreground">
                            {issue.status.replace("-", " ")}
                          </span>
                        </div>
                        <span className="text-sm text-muted-foreground">Reported {issue.reportedDate}</span>
                      </div>
                      {issue.status === "resolved" && (
                        <div className="flex items-center justify-between pt-2 border-t">
                          <span className="text-sm text-muted-foreground">Rate this resolution:</span>
                          <div className="flex space-x-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star key={star} className="h-4 w-4 text-yellow-400 fill-current cursor-pointer" />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default function CitizenDashboard() {
  return (
    <AuthGuard allowedRoles={["citizen"]}>
      <CitizenDashboardContent />
    </AuthGuard>
  )
}
