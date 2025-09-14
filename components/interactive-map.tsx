"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Navigation, ZoomIn, ZoomOut, Layers, Filter } from "lucide-react"

interface MapIssue {
  id: string
  title: string
  category: string
  status: "pending" | "in-progress" | "resolved"
  priority: "low" | "medium" | "high"
  location: {
    lat: number
    lng: number
    address: string
  }
  duplicateCount?: number
  reportedDate: string
}

interface InteractiveMapProps {
  issues: MapIssue[]
  onIssueClick?: (issue: MapIssue) => void
  showFilters?: boolean
  height?: string
}

const mockMapIssues: MapIssue[] = [
  {
    id: "1",
    title: "Pothole on Main Street",
    category: "Roads",
    status: "in-progress",
    priority: "high",
    location: { lat: 40.7128, lng: -74.006, address: "Main St & 5th Ave" },
    duplicateCount: 7,
    reportedDate: "2024-01-15",
  },
  {
    id: "2",
    title: "Broken Streetlight",
    category: "Electricity",
    status: "pending",
    priority: "medium",
    location: { lat: 40.7589, lng: -73.9851, address: "Park Avenue" },
    duplicateCount: 3,
    reportedDate: "2024-01-18",
  },
  {
    id: "3",
    title: "Water Leak",
    category: "Water",
    status: "pending",
    priority: "high",
    location: { lat: 40.7505, lng: -73.9934, address: "Central District" },
    duplicateCount: 12,
    reportedDate: "2024-01-19",
  },
  {
    id: "4",
    title: "Overflowing Garbage",
    category: "Waste",
    status: "resolved",
    priority: "low",
    location: { lat: 40.7829, lng: -73.9654, address: "Park Area" },
    duplicateCount: 1,
    reportedDate: "2024-01-10",
  },
  {
    id: "5",
    title: "Damaged Sidewalk",
    category: "Roads",
    status: "pending",
    priority: "medium",
    location: { lat: 40.7282, lng: -74.0776, address: "Broadway & 42nd" },
    duplicateCount: 4,
    reportedDate: "2024-01-20",
  },
]

const statusColors = {
  pending: "#f59e0b", // yellow
  "in-progress": "#3b82f6", // blue
  resolved: "#10b981", // green
}

const priorityColors = {
  low: "#10b981", // green
  medium: "#f59e0b", // yellow
  high: "#ef4444", // red
}

export default function InteractiveMap({
  issues = mockMapIssues,
  onIssueClick,
  showFilters = true,
  height = "h-96",
}: InteractiveMapProps) {
  const [selectedIssue, setSelectedIssue] = useState<MapIssue | null>(null)
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.006 })
  const [zoomLevel, setZoomLevel] = useState(12)

  const filteredIssues = issues.filter((issue) => {
    return (
      (filterStatus === "all" || issue.status === filterStatus) &&
      (filterCategory === "all" || issue.category === filterCategory)
    )
  })

  const handleIssueClick = (issue: MapIssue) => {
    setSelectedIssue(issue)
    setMapCenter({ lat: issue.location.lat, lng: issue.location.lng })
    onIssueClick?.(issue)
  }

  const handleZoomIn = () => {
    setZoomLevel(Math.min(zoomLevel + 1, 18))
  }

  const handleZoomOut = () => {
    setZoomLevel(Math.max(zoomLevel - 1, 8))
  }

  const handleRecenter = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setMapCenter({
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

  return (
    <div className="space-y-4">
      {showFilters && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Map Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={filterStatus === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("all")}
              >
                All Issues
              </Button>
              <Button
                variant={filterStatus === "pending" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("pending")}
              >
                Pending
              </Button>
              <Button
                variant={filterStatus === "in-progress" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("in-progress")}
              >
                In Progress
              </Button>
              <Button
                variant={filterStatus === "resolved" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("resolved")}
              >
                Resolved
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-0">
          <div className={`${height} bg-gradient-to-br from-blue-50 to-green-50 rounded-lg relative overflow-hidden`}>
            {/* Map Controls */}
            <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
              <Button size="sm" variant="secondary" onClick={handleZoomIn}>
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="secondary" onClick={handleZoomOut}>
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="secondary" onClick={handleRecenter}>
                <Navigation className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="secondary">
                <Layers className="h-4 w-4" />
              </Button>
            </div>

            {/* Map Grid Background */}
            <div className="absolute inset-0 opacity-10">
              <div className="grid grid-cols-12 grid-rows-8 h-full w-full">
                {Array.from({ length: 96 }).map((_, i) => (
                  <div key={i} className="border border-gray-300" />
                ))}
              </div>
            </div>

            {/* Issue Markers */}
            <div className="absolute inset-0 p-4">
              {filteredIssues.map((issue, index) => {
                // Calculate position based on lat/lng (simplified for demo)
                const x = ((issue.location.lng + 74.1) / 0.2) * 100
                const y = ((40.8 - issue.location.lat) / 0.1) * 100

                return (
                  <div
                    key={issue.id}
                    className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all hover:scale-110"
                    style={{
                      left: `${Math.max(5, Math.min(95, x))}%`,
                      top: `${Math.max(5, Math.min(95, y))}%`,
                    }}
                    onClick={() => handleIssueClick(issue)}
                  >
                    <div className="relative">
                      {/* Marker */}
                      <div
                        className="w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center"
                        style={{ backgroundColor: statusColors[issue.status] }}
                      >
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: priorityColors[issue.priority] }}
                        />
                      </div>

                      {/* Duplicate Count Badge */}
                      {issue.duplicateCount && issue.duplicateCount > 1 && (
                        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {issue.duplicateCount}
                        </div>
                      )}

                      {/* Tooltip on Hover */}
                      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded-lg shadow-lg border opacity-0 hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20">
                        <div className="text-sm font-medium">{issue.title}</div>
                        <div className="text-xs text-muted-foreground">{issue.location.address}</div>
                        <div className="flex items-center space-x-1 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {issue.category}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {issue.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg border">
              <div className="text-sm font-medium mb-2">Legend</div>
              <div className="space-y-1 text-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span>Pending</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <span>In Progress</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span>Resolved</span>
                </div>
              </div>
            </div>

            {/* Center Marker */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <MapPin className="h-6 w-6 text-primary opacity-50" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Selected Issue Details */}
      {selectedIssue && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{selectedIssue.title}</span>
              <Button variant="ghost" size="sm" onClick={() => setSelectedIssue(null)}>
                ×
              </Button>
            </CardTitle>
            <CardDescription>{selectedIssue.location.address}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2 mb-2">
              <Badge variant="outline">{selectedIssue.category}</Badge>
              <Badge variant="outline">{selectedIssue.status}</Badge>
              <Badge variant="outline">{selectedIssue.priority} priority</Badge>
              {selectedIssue.duplicateCount && selectedIssue.duplicateCount > 1 && (
                <Badge variant="secondary">{selectedIssue.duplicateCount} reports</Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">Reported on {selectedIssue.reportedDate}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
