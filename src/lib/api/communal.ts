import { request } from "./client";

export type CommunalIdRow = {
  reference_id: string;
  creator_id?: number | null;
  creator_name?: string | null;
  creator_broadcast_name?: string | null;
  network_id: string;
  zone_count: number;
  created_at?: string | null;
};

export type CommunalValidateResult = {
  valid: boolean;
  zone_type: string;
  reference_id: string;
  display_name?: string | null;
  message?: string | null;
  exists?: boolean | null;
  zones?: Array<{
    id: number;
    name?: string;
    zone_id?: string;
    type?: string;
    owner_id?: number;
    owner_name?: string | null;
  }>;
};

export type CommunalZone = {
  id: string | number;
  zone_id?: string | number;
  name?: string;
  type?: string;
  zone_type?: string;
  owner_id?: string | number;
  owner_name?: string | null;
  creator_id?: string | number;
  is_primary?: boolean;
  geometry?: Record<string, unknown>;
  config?: Record<string, unknown>;
  h3_cells?: string[];
  geo_fence_polygon?: unknown;
  shared_via_communal?: boolean;
};

/** Public Communal IDs that already have zones (Individual signup). */
export type CommunalPreview = {
  reference_id: string;
  creator_id?: number | null;
  creator_name?: string | null;
  creator_broadcast_name?: string | null;
  network_id?: string;
  zone_count?: number;
  zones: CommunalZone[];
  members: Array<{ id: string; name: string }>;
};

/** Zone shapes and creator name for visitors who are not signed in. */
export async function previewCommunalId(referenceId: string) {
  const id = referenceId.trim().toUpperCase();
  return request<CommunalPreview>({
    method: "GET",
    path: `/zones/communal-ids/${encodeURIComponent(id)}/preview`,
    auth: false,
  });
}

export async function listCommunalIdsPublic() {
  return request<CommunalIdRow[]>({
    method: "GET",
    path: "/zones/communal-ids/public",
    auth: false,
  });
}

export async function validateCommunalIdPublic(referenceId: string) {
  return request<CommunalValidateResult>({
    method: "POST",
    path: "/zones/validate-reference/public",
    body: {
      zone_type: "communal_id",
      reference_id: referenceId.trim().toUpperCase(),
    },
    auth: false,
  });
}

/** Authenticated registry of Communal IDs (all networks). */
export async function listCommunalIds() {
  return request<CommunalIdRow[]>({
    method: "GET",
    path: "/zones/communal-ids",
  });
}

/** Zones tagged with a Communal ID (may include other networks). */
export async function listZonesForCommunalId(referenceId: string) {
  const id = referenceId.trim().toUpperCase();
  return request<CommunalZone[]>({
    method: "GET",
    path: `/zones/communal-ids/${encodeURIComponent(id)}/zones`,
  });
}

/** Individual accounts that joined this Communal ID at signup. */
export type CommunalJoinedMember = {
  id: string;
  name: string;
  broadcast_name?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  username?: string | null;
  email?: string | null;
  address?: string | null;
  zone_id?: string | null;
  role?: string | null;
  account_type?: string | null;
  active?: boolean;
  online?: boolean;
  avatar_url?: string | null;
  communal_id: string;
  location?: { latitude: number; longitude: number } | null;
  lastSeen?: string | null;
};

export type CommunalJoinResult = {
  communal_id: string;
  already_joined: boolean;
  welcome_message?: string | null;
};

export async function joinCommunalId(referenceId: string) {
  const id = referenceId.trim().toUpperCase();
  return request<CommunalJoinResult>({
    method: "POST",
    path: `/zones/communal-ids/${encodeURIComponent(id)}/join`,
  });
}

export type CommunalWelcome = {
  communal_id: string;
  joined: boolean;
  welcome_message?: string | null;
};

/** The welcome message of a community the signed-in account joined (null when it has not). */
export async function getCommunalWelcome(referenceId: string) {
  const id = referenceId.trim().toUpperCase();
  return request<CommunalWelcome>({
    method: "GET",
    path: `/zones/communal-ids/${encodeURIComponent(id)}/welcome`,
  });
}

export type CommunalLeaveResult = {
  communal_id: string;
  left: boolean;
};

/** Leave a joined community, which frees the zone slot it used. */
export async function leaveCommunalId(referenceId: string) {
  const id = referenceId.trim().toUpperCase();
  return request<CommunalLeaveResult>({
    method: "POST",
    path: `/zones/communal-ids/${encodeURIComponent(id)}/leave`,
  });
}

/** A community the signed-in account joined, with its zones (view-only). */
export type JoinedCommunity = {
  communal_id: string;
  /** True when it counts toward the zone limit (all but a Solo Individual's primary community). */
  counts_toward_limit: boolean;
  /** A Solo Individual's first community: their primary, no secondary slot used. */
  is_primary_slot?: boolean;
  /** Primary zones it counts as: 1 per zone it adds (0 when all are already on the Zones list). */
  counts_as_zones?: number;
  network_id?: string | null;
  creator_name?: string | null;
  /** All the community's zones. */
  zone_count: number;
  /** The zones it adds; a zone already on the Zones list or under another community is left out. */
  zones: CommunalZone[];
};

export async function listJoinedCommunities() {
  return request<JoinedCommunity[]>({
    method: "GET",
    path: "/zones/joined-communities",
  });
}

export async function listMembersForCommunalId(referenceId: string) {
  const id = referenceId.trim().toUpperCase();
  return request<CommunalJoinedMember[]>({
    method: "GET",
    path: `/zones/communal-ids/${encodeURIComponent(id)}/members`,
  });
}
