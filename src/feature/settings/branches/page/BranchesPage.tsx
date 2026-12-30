"use client"

import { useState } from "react"
import { toast } from "sonner"
import { AppHeader } from "@/layout/AppHeader"
import { PageBody } from "@/components/PageBody"
import { SectionCard } from "@/components/SectionCard"
import { StatusBadge } from "@/components/StatusBadge"
import { DOW_FULL_NAMES } from "@/lib/format"
import { fmtClock } from "@/lib/status"
import { branchSchedule } from "@/lib/branch-schedule"
import {
  BranchDeleteButton,
  BranchFormButton,
  RoomButton,
} from "../components/BranchEditor"
import { MOCK_BRANCHES } from "../mock-data"
import type { Branch, BranchInput, BranchesData, RoomInput } from "../types"

export function BranchesPage() {
  const [data, setData] = useState<BranchesData>(() => ({
    globalDays: [...MOCK_BRANCHES.globalDays],
    branches: MOCK_BRANCHES.branches.map((b) => ({
      ...b,
      operatingDays: [...b.operatingDays],
      timeSlots: b.timeSlots.map((s) => ({ ...s })),
      rooms: b.rooms.map((r) => ({ ...r })),
    })),
  }))

  const saveBranch = (input: BranchInput, existingId?: string) => {
    setData((prev) => {
      if (existingId) {
        return {
          ...prev,
          branches: prev.branches.map((b) =>
            b.id === existingId
              ? {
                  ...b,
                  name: input.name,
                  address: input.address || null,
                  phone: input.phone || null,
                  teaching: input.teaching,
                  operatingDays: input.operatingDays,
                  timeSlots: input.timeSlots,
                  breakMinutes: input.breakMinutes,
                }
              : b
          ),
        }
      }
      const branch: Branch = {
        id: `branch-${Date.now()}`,
        name: input.name,
        short: input.short,
        address: input.address || null,
        phone: input.phone || null,
        teaching: input.teaching,
        operatingDays: input.operatingDays,
        timeSlots: input.timeSlots,
        breakMinutes: input.breakMinutes,
        active: true,
        rooms: [],
        _count: { users: 0, classes: 0 },
      }
      return { ...prev, branches: [...prev.branches, branch] }
    })
    toast.success(existingId ? "Branch updated" : "Branch created")
  }

  const saveRoom = (branchId: string, room: RoomInput) => {
    setData((prev) => ({
      ...prev,
      branches: prev.branches.map((b) => {
        if (b.id !== branchId) return b
        if (room.id) {
          return {
            ...b,
            rooms: b.rooms.map((r) =>
              r.id === room.id
                ? { ...r, name: room.name, colour: room.colour, active: room.active }
                : r
            ),
          }
        }
        return {
          ...b,
          rooms: [
            ...b.rooms,
            {
              id: `room-${Date.now()}`,
              branchId,
              name: room.name,
              colour: room.colour,
              sortOrder: b.rooms.length,
              active: room.active,
            },
          ],
        }
      }),
    }))
    toast.success("Room saved")
  }

  const deleteRoom = (branchId: string, roomId: string, name: string) => {
    setData((prev) => ({
      ...prev,
      branches: prev.branches.map((b) =>
        b.id === branchId ? { ...b, rooms: b.rooms.filter((r) => r.id !== roomId) } : b
      ),
    }))
    toast.success(`Room ${name} deleted`)
  }

  const deleteBranch = (branch: { id: string; name: string }) => {
    setData((prev) => ({
      ...prev,
      branches: prev.branches.filter((b) => b.id !== branch.id),
    }))
    toast.success(`Branch ${branch.name} deleted`)
  }

  return (
    <>
      <AppHeader
        title="Branches & rooms"
        subtitle="Each branch keeps its own operating days, 50-minute time slots and colour rooms. Adding a branch needs no code change."
        actions={<BranchFormButton onSave={saveBranch} />}
      />
      <PageBody>
        <div className="space-y-4">
          {data.branches.map((b) => {
            const { days, slots } = branchSchedule(b, data.globalDays)
            return (
              <SectionCard
                key={b.id}
                title={`${b.name} (${b.short})`}
                hint={`${b._count.users} active staff · ${b._count.classes} active classes${b.address ? ` · ${b.address}` : ""}`}
                action={
                  <div className="flex gap-1.5">
                    <BranchFormButton
                      existing={{
                        id: b.id,
                        name: b.name,
                        short: b.short,
                        address: b.address ?? "",
                        phone: b.phone ?? "",
                        teaching: b.teaching,
                        operatingDays: b.operatingDays,
                        timeSlots: b.timeSlots,
                        breakMinutes: b.breakMinutes,
                      }}
                      onSave={saveBranch}
                    />
                    <BranchDeleteButton
                      branch={{
                        id: b.id,
                        name: b.name,
                        staff: b._count.users,
                        classes: b._count.classes,
                      }}
                      onDelete={deleteBranch}
                    />
                  </div>
                }
              >
                {b.teaching ? (
                  <div className="space-y-2.5 text-sm">
                    <div>
                      <span className="text-muted-foreground">
                        Operating days:{" "}
                      </span>
                      {days
                        .map((d) => DOW_FULL_NAMES[d].slice(0, 3))
                        .join(", ")}
                      <span className="text-muted-foreground">
                        {" "}
                        · break {b.breakMinutes} min
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-muted-foreground">Slots:</span>
                      {slots.map((s) => (
                        <StatusBadge
                          key={s.start}
                          text={`${fmtClock(s.start)}–${fmtClock(s.end)}`}
                          style="b-slate"
                        />
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-muted-foreground">Rooms:</span>
                      {b.rooms.map((r) => (
                        <RoomButton
                          key={r.id}
                          branchId={b.id}
                          room={{
                            id: r.id,
                            name: r.name,
                            colour: r.colour,
                            active: r.active,
                          }}
                          onSave={saveRoom}
                          onDelete={deleteRoom}
                        />
                      ))}
                      <RoomButton
                        branchId={b.id}
                        onSave={saveRoom}
                        onDelete={deleteRoom}
                      />
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Office only — no classes.
                  </p>
                )}
              </SectionCard>
            )
          })}
        </div>
      </PageBody>
    </>
  )
}
