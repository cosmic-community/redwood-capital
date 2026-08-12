import type { Metadata } from 'next'
import SectionHeading from '@/components/SectionHeading'
import TeamMemberCard from '@/components/TeamMemberCard'
import { getTeamMembers } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Team — Redwood Capital',
  description: 'Meet the team behind Redwood Capital, investing in the founders shaping the future.',
}

export default async function TeamPage() {
  const teamMembers = await getTeamMembers()

  return (
    <div className="py-20 max-w-7xl mx-auto px-6 lg:px-8">
      <SectionHeading
        eyebrow="Team"
        title="The people behind the partnership"
        description="A team of operators, investors, and builders committed to helping founders grow."
      />
      {teamMembers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      ) : (
        <p className="text-redwood-600">Team information coming soon.</p>
      )}
    </div>
  )
}