"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { JobRole } from "@/lib/interview-data"

interface RoleSelectorProps {
  roles: JobRole[]
  selectedRole: JobRole | null
  onSelectRole: (role: JobRole) => void
}

export function RoleSelector({ roles, selectedRole, onSelectRole }: RoleSelectorProps) {
  const technicalRoles = roles.filter(role => role.category === "technical")
  const nonTechnicalRoles = roles.filter(role => role.category === "non-technical")

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="h-1 w-8 rounded-full bg-primary" />
          <h3 className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Technical Roles</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {technicalRoles.map(role => (
            <RoleCard
              key={role.id}
              role={role}
              isSelected={selectedRole?.id === role.id}
              onSelect={() => onSelectRole(role)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="h-1 w-8 rounded-full bg-accent" />
          <h3 className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Non-Technical Roles</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {nonTechnicalRoles.map(role => (
            <RoleCard
              key={role.id}
              role={role}
              isSelected={selectedRole?.id === role.id}
              onSelect={() => onSelectRole(role)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

interface RoleCardProps {
  role: JobRole
  isSelected: boolean
  onSelect: () => void
}

function RoleCard({ role, isSelected, onSelect }: RoleCardProps) {
  return (
    <Card
      className={cn(
        "cursor-pointer transition-all duration-200 hover:shadow-md hover:border-primary/50",
        isSelected && "border-primary bg-primary/5 shadow-md ring-2 ring-primary/20"
      )}
      onClick={onSelect}
    >
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-2xl">
            {role.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-card-foreground truncate">{role.title}</h4>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2">{role.description}</p>
            <Badge variant="secondary" className="mt-2 text-xs">
              {role.questions.length} questions
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
