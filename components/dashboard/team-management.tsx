// ============================================================
// TeamManagement — Clerk Organization Management
// ============================================================
// Features:
// - OrganizationSwitcher to create/switch organizations
// - Members list with roles (fetched from Clerk)
// - Invite new members via email (Admin only)
// - Delete organization (Admin only)
// - RBAC: Only Admins can invite, create orgs, or manage members
// ============================================================

"use client"

import { useState, useEffect } from "react"
import {
  useOrganization,
  useOrganizationList,
} from "@clerk/nextjs"
import { OrganizationSwitcher } from "@clerk/nextjs"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import {
  Users,
  Mail,
  Plus,
  Building2,
  Loader2,
  UserPlus,
  ShieldCheck,
  User,
  Lock,
} from "lucide-react"

/** Shape of a membership returned by Clerk */
interface Membership {
  id: string
  role: string
  identifier: string
  firstName: string
  lastName: string
  imageUrl?: string
}

export function TeamManagement() {
  const { organization, isLoaded: orgLoaded, membership } =
    useOrganization()
  const { setActive, createOrganization } = useOrganizationList()

  // ---- Determine if current user is Admin ----
  const isAdmin = membership?.role === "org:admin"

  const [inviteEmail, setInviteEmail] = useState("")
  const [inviting, setInviting] = useState(false)
  const [inviteMessage, setInviteMessage] = useState<{
    type: "success" | "error"
    text: string
  } | null>(null)

  const [newOrgName, setNewOrgName] = useState("")
  const [creating, setCreating] = useState(false)
  const [createMessage, setCreateMessage] = useState<{
    type: "success" | "error"
    text: string
  } | null>(null)

  const [memberships, setMemberships] = useState<Membership[] | null>(null)
  const [loadingMembers, setLoadingMembers] = useState(false)

  // ---- Load members ----
  async function loadMembers() {
    if (!organization) return
    setLoadingMembers(true)
    try {
      const result = await organization.getMemberships()
      const mapped: Membership[] = result.data.map((m: any) => ({
        id: m.id,
        role: m.role === "org:admin" ? "Admin" : "Member",
        identifier: m.publicUserData?.identifier || "Unknown",
        firstName: m.publicUserData?.firstName || "",
        lastName: m.publicUserData?.lastName || "",
        imageUrl: m.publicUserData?.imageUrl,
      }))
      setMemberships(mapped)
    } catch {
      setMemberships([])
    } finally {
      setLoadingMembers(false)
    }
  }

  useEffect(() => {
    if (organization) loadMembers()
  }, [organization])

  // ---- Invite member (Admin only) ----
  async function handleInvite(e: React.FormEvent) {
    e.preventDefault()
    if (!organization || !inviteEmail.trim()) return

    setInviting(true)
    setInviteMessage(null)
    try {
      await organization.inviteMember({
        emailAddress: inviteEmail.trim(),
        role: "org:member",
      })

      // Fire notification + email for the invite
      try {
        await fetch("/api/notifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "team_invite",
            title: "Team Invitation Sent",
            message: `Invitation sent to ${inviteEmail.trim()} to join ${organization.name}.`,
            email: inviteEmail.trim(),
            inviterName: "An Admin",
            orgName: organization.name,
          }),
        })
      } catch {
        // Notifications are best-effort
      }

      setInviteMessage({
        type: "success",
        text: `Invitation sent to ${inviteEmail}`,
      })
      setInviteEmail("")
    } catch (err) {
      setInviteMessage({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Failed to send invitation",
      })
    } finally {
      setInviting(false)
    }
  }

  // ---- Create organization ----
  async function handleCreateOrg(e: React.FormEvent) {
    e.preventDefault()
    if (!newOrgName.trim()) return

    setCreating(true)
    setCreateMessage(null)
    try {
      if (!createOrganization) return
      const org = await createOrganization({ name: newOrgName.trim() })
      if (setActive) await setActive({ organization: org })
      setCreateMessage({
        type: "success",
        text: `Organization "${newOrgName}" created!`,
      })
      setNewOrgName("")
      loadMembers()
    } catch (err) {
      setCreateMessage({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Failed to create organization",
      })
    } finally {
      setCreating(false)
    }
  }

  // ---- Remove member (Admin only) ----
  async function handleRemoveMember(membershipId: string) {
    if (!organization || !isAdmin) return
    try {
      await organization.removeMember(membershipId)
      loadMembers()
    } catch (err) {
      console.error("Failed to remove member:", err)
    }
  }

  // ============ Loading ============
  if (!orgLoaded) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-zinc-400" />
        <span className="ml-3 text-sm text-zinc-400">
          Loading organizations...
        </span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* ===== Org Switcher ===== */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-zinc-500" />
            <div>
              <CardTitle>Organization</CardTitle>
              <CardDescription>
                Switch between or create organizations
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <OrganizationSwitcher
            afterCreateOrganizationUrl="/dashboard/team"
            afterLeaveOrganizationUrl="/dashboard/team"
            afterSelectOrganizationUrl="/dashboard/team"
            appearance={{
              elements: {
                rootBox: "w-full",
                organizationSwitcherTrigger:
                  "w-full rounded-lg border border-zinc-300 px-4 py-2 text-sm hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800",
                organizationSwitcherPopoverCard:
                  "shadow-xl border border-zinc-200 dark:border-zinc-800",
              },
            }}
          />
        </CardContent>
      </Card>

      {/* ===== Create Organization (Admin only) ===== */}
      {isAdmin && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-zinc-500" />
              <CardTitle>Create Organization</CardTitle>
            </div>
            <CardDescription>
              Start a new organization for your team
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateOrg} className="flex gap-3">
              <input
                type="text"
                placeholder="Organization name..."
                value={newOrgName}
                onChange={(e) => setNewOrgName(e.target.value)}
                className={cn(
                  "h-10 flex-1 rounded-lg border border-zinc-300 bg-transparent px-3 text-sm",
                  "focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20",
                  "dark:border-zinc-700 dark:text-zinc-100 dark:focus:border-indigo-400",
                  "placeholder:text-zinc-400"
                )}
              />
              <Button type="submit" isLoading={creating}>
                <Plus className="h-4 w-4" />
                Create
              </Button>
            </form>
            {createMessage && (
              <p
                className={cn(
                  "mt-2 text-sm",
                  createMessage.type === "success"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-red-600 dark:text-red-400"
                )}
              >
                {createMessage.text}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* ===== No Org ===== */}
      {!organization ? (
        <Card>
          <CardContent className="flex flex-col items-center py-12">
            <Users className="mb-4 h-12 w-12 text-zinc-300 dark:text-zinc-600" />
            <p className="text-lg font-medium text-zinc-600 dark:text-zinc-400">
              No organization selected
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              Create a new organization or select one from the switcher.
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* ===== RBAC Banner (for non-admins) ===== */}
          {!isAdmin && (
            <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-400">
              <Lock className="h-4 w-4 shrink-0" />
              <span>
                You have <strong>Member</strong> role. Only Admins can invite
                new members or create organizations.
              </span>
            </div>
          )}

          {/* ===== Members List ===== */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-zinc-500" />
                <CardTitle>Team Members</CardTitle>
                <Badge variant="default" className="ml-auto">
                  {memberships?.length || 0} members
                </Badge>
              </div>
              <CardDescription>
                Members of <strong>{organization.name}</strong>
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              {loadingMembers ? (
                <div className="flex items-center justify-center py-10">
                  <Loader2 className="h-5 w-5 animate-spin text-zinc-400" />
                </div>
              ) : memberships && memberships.length > 0 ? (
                <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {memberships.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center gap-3 px-6 py-3.5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/30"
                    >
                      <Avatar size="sm">
                        <AvatarFallback
                          initials={
                            member.firstName && member.lastName
                              ? `${member.firstName[0]}${member.lastName[0]}`
                              : member.identifier.slice(0, 2).toUpperCase()
                          }
                        />
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                          {member.firstName && member.lastName
                            ? `${member.firstName} ${member.lastName}`
                            : member.identifier}
                        </p>
                        <p className="text-xs text-zinc-400">
                          {member.identifier}
                        </p>
                      </div>
                      <Badge
                        variant={
                          member.role === "Admin" ? "purple" : "default"
                        }
                      >
                        {member.role === "Admin" ? (
                          <ShieldCheck className="mr-1 h-3 w-3" />
                        ) : (
                          <User className="mr-1 h-3 w-3" />
                        )}
                        {member.role}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-10 text-center text-sm text-zinc-400">
                  No members found.
                </div>
              )}
            </CardContent>
          </Card>

          {/* ===== Invite Member (Admin only) ===== */}
          {isAdmin && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <UserPlus className="h-5 w-5 text-zinc-500" />
                  <CardTitle>Invite Member</CardTitle>
                </div>
                <CardDescription>
                  Send an invitation to join{" "}
                  <strong>{organization.name}</strong>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleInvite} className="flex gap-3">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                    <input
                      type="email"
                      placeholder="colleague@company.com"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      className={cn(
                        "h-10 w-full rounded-lg border border-zinc-300 bg-transparent pl-10 pr-3 text-sm",
                        "focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20",
                        "dark:border-zinc-700 dark:text-zinc-100 dark:focus:border-indigo-400",
                        "placeholder:text-zinc-400"
                      )}
                    />
                  </div>
                  <Button type="submit" isLoading={inviting}>
                    <UserPlus className="h-4 w-4" />
                    Invite
                  </Button>
                </form>
                {inviteMessage && (
                  <p
                    className={cn(
                      "mt-2 text-sm",
                      inviteMessage.type === "success"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-600 dark:text-red-400"
                    )}
                  >
                    {inviteMessage.text}
                  </p>
                )}
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  )
}
