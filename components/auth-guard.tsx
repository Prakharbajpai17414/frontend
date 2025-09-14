"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Users, Building2, MapPin } from "lucide-react"
import Link from "next/link"

interface User {
  email: string
  role: "citizen" | "admin" | "department"
}

interface AuthGuardProps {
  children: React.ReactNode
  allowedRoles: ("citizen" | "admin" | "department")[]
  redirectTo?: string
}

export default function AuthGuard({ children, allowedRoles, redirectTo = "/login" }: AuthGuardProps) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check for user session
    const userData = localStorage.getItem("user")
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData)
        setUser(parsedUser)
      } catch (error) {
        console.error("Error parsing user data:", error)
        localStorage.removeItem("user")
      }
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (!isLoading && !user) {
      router.push(redirectTo)
    }
  }, [isLoading, user, router, redirectTo])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 rounded-lg bg-primary flex items-center justify-center mx-auto mb-4">
            <MapPin className="h-7 w-7 text-primary-foreground animate-pulse" />
          </div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect to login
  }

  if (!allowedRoles.includes(user.role)) {
    const roleIcons = {
      citizen: Users,
      admin: Shield,
      department: Building2,
    }

    const Icon = roleIcons[user.role]

    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardHeader className="text-center">
            <div className="h-16 w-16 rounded-lg bg-destructive/10 flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-destructive" />
            </div>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>You don't have permission to access this page. Your current role is:</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <Icon className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium capitalize">{user.role}</span>
            </div>
            <div className="space-y-2">
              <Link href="/">
                <Button variant="outline" className="w-full bg-transparent">
                  Go to Home
                </Button>
              </Link>
              <Button
                variant="ghost"
                className="w-full"
                onClick={() => {
                  localStorage.removeItem("user")
                  router.push("/login")
                }}
              >
                Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return <>{children}</>
}
