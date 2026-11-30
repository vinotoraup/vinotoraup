// Anchors of the openings on /job-opportunities: /job-opportunities#<anchor>
// opens that role and scrolls to it (the home page role cards link there).
export const roleAnchors = {
  customerRelations: 'customer-relations-agent',
  salesRepresentative: 'sales-representative',
  administrativeAssistant: 'administrative-assistant',
  teamLeader: 'team-leader',
} as const;

export type RoleKey = keyof typeof roleAnchors;
