"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Shield, Building2, MapPin, TrendingUp, CheckCircle, LogIn } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { LucideIcon } from 'lucide-react'

type StatItem = {
  label: string;
  value: string;
  icon: LucideIcon;
}

export default function HomePage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null)

  const roles = [
    {
      id: "citizen",
      title: "Citizen Portal",
      description: "Report civic issues in your community",
      icon: Users,
      color: "bg-primary",
      features: ["Quick Issue Reporting", "Real-time Tracking", "Community Updates"],
      href: "/citizen",
    },
    {
      id: "admin",
      title: "Admin Dashboard",
      description: "Manage and validate reported issues",
      icon: Shield,
      color: "bg-secondary",
      features: ["AI-Powered Insights", "Issue Validation", "Department Coordination"],
      href: "/admin",
    },
    {
      id: "department",
      title: "Department Panel",
      description: "Resolve assigned civic issues",
      icon: Building2,
      color: "bg-accent",
      features: ["Task Management", "Progress Tracking", "Resolution Documentation"],
      href: "/department",
    },
  ]

  const stats: StatItem[] = [
    { label: "Issues Reported", value: "2,847", icon: MapPin }, // Changed back to MapPin
    { label: "Issues Resolved", value: "2,234", icon: CheckCircle },
    { label: "Active Departments", value: "12", icon: Building2 },
    { label: "Response Rate", value: "94%", icon: TrendingUp },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div>
                <Image
                  src="/logo.png" // Add your logo file in the public folder
                  alt="JanMitra Logo"
                  width={50}
                  height={50}
                  className="text-primary-foreground"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">JanMitra</h1>
                <p className="text-sm text-muted-foreground">Smart Civic Issue Resolution</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">

              <Link href="/login">
                <Button variant="outline">
                  <LogIn className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Connecting Citizens with
            <span className="text-primary"> Smart Governance</span>
          </h2>
          <p className="text-xl text-muted-foreground text-balance mb-8">
            A next-generation platform that streamlines civic issue reporting and resolution through AI-powered
            insights, real-time tracking, and seamless collaboration.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => {
              const StatIcon = stat.icon;
              return (
                <Card key={index} className="text-center">
                  <CardContent className="pt-6">
                    <StatIcon className="h-8 w-8 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Role Selection */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8">Choose Your Portal</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {roles.map((role) => {
              const Icon = role.icon
              return (
                <Card
                  key={role.id}
                  className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                    selectedRole === role.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedRole(role.id)}
                >
                  <CardHeader className="text-center">
                    <div
                      className={`w-16 h-16 ${role.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{role.title}</CardTitle>
                    <CardDescription className="text-base">{role.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {role.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link href="/login">
                      <Button className="w-full" variant={selectedRole === role.id ? "default" : "outline"}>
                        Access {role.title}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Features Preview */}
        <div className="mt-20 max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-12">Platform Features</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Image
                  src="/maps.png"
                  alt="Interactive Maps"
                  width={32}
                  height={32}
                  className="text-primary mb-2"
                />
                <CardTitle>Interactive Maps</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Real-time visualization of civic issues with GPS-accurate location tracking and status indicators.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-secondary mb-2" />
                <CardTitle>AI-Powered Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Smart duplicate detection, priority automation, and predictive analytics for better resource
                  allocation.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CheckCircle className="h-8 w-8 text-accent mb-2" />
                <CardTitle>Transparent Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Complete visibility into issue resolution progress with real-time updates and proof of completion.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card/50 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2024 CivicConnect. Building smarter communities through technology.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

