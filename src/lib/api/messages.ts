import { request } from "./client";

const DEVICE_HID_KEY = "szp_marketing_device_hid";

export type MessageType =
  | "SENSOR"
  | "PANIC"
  | "NS_PANIC"
  | "UNKNOWN"
  | "PRIVATE"
  | "PA"
  | "SERVICE"
  | "WELLNESS_CHECK"
  | "CHAT";

export type MessagePosition = {
  latitude: number;
  longitude: number;
};

export type ComposeZoneOption = {
  zone_record_id: number;
  zone_id: string;
  name: string | null;
  label: string;
  tier: string;
};

export type PrivateSearchMember = {
  id: number;
  display_name: string;
  broadcast_name: string | null;
  first_name: string | null;
  last_name: string | null;
  email: string;
  zone_id: string | null;
  subtitle: string;
};

export type PrivateLocationStatus =
  | "inside_zone"
  | "outside_zone"
  | "no_coordinates"
  | "not_in_network";

export type PropagationResult = {
  id?: string | null;
  skipped?: boolean;
  reason?: string | null;
  delivered_owner_ids?: number[];
  zone_ids?: string[];
};

function readObject<T>(data: unknown): T | null {
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;
  return data as T;
}

export function getOrCreateWebHid(): string {
  try {
    const existing = localStorage.getItem(DEVICE_HID_KEY);
    if (existing) return existing;
    const suffix = Math.random().toString(36).slice(2, 10).toUpperCase();
    const next = `WEB-${suffix}`;
    localStorage.setItem(DEVICE_HID_KEY, next);
    return next;
  } catch {
    return `WEB-${Date.now().toString(36).toUpperCase()}`;
  }
}

export async function listComposeZones(position?: MessagePosition) {
  const result = await request<unknown>({
    method: "GET",
    path: "/message-feature/compose/zones",
    params: position
      ? { latitude: position.latitude, longitude: position.longitude }
      : undefined,
  });
  const body = readObject<{ zones?: ComposeZoneOption[] }>(result.data);
  const zones = Array.isArray(result.data)
    ? (result.data as ComposeZoneOption[])
    : (body?.zones ?? []);
  return { ...result, data: { zones } };
}

export async function searchPrivateMessageRecipients(
  query: string,
  position?: MessagePosition,
  zoneRecordId?: number,
) {
  const result = await request<unknown>({
    method: "GET",
    path: "/message-feature/members/search",
    params: {
      q: query.trim(),
      ...(position
        ? { latitude: position.latitude, longitude: position.longitude }
        : {}),
      ...(zoneRecordId != null ? { zone_record_id: zoneRecordId } : {}),
    },
  });
  const body = readObject<{
    members?: PrivateSearchMember[];
    location_status?: PrivateLocationStatus;
    zone_ids?: string[];
  }>(result.data);
  return {
    ...result,
    data: {
      members: body?.members ?? [],
      location_status: body?.location_status ?? null,
      zone_ids: body?.zone_ids ?? [],
    },
  };
}

export async function listComposeZoneRecipients(params: {
  zoneRecordId?: number | null;
  type: MessageType;
  position?: MessagePosition;
  query?: string;
}) {
  const result = await request<unknown>({
    method: "GET",
    path: "/message-feature/compose/recipients",
    params: {
      ...(params.zoneRecordId != null
        ? { zone_record_id: params.zoneRecordId }
        : {}),
      type: params.type,
      q: params.query?.trim() ?? "",
      ...(params.position
        ? {
            latitude: params.position.latitude,
            longitude: params.position.longitude,
          }
        : {}),
    },
  });
  const body = readObject<{ members?: PrivateSearchMember[] }>(result.data);
  return {
    ...result,
    data: { members: body?.members ?? [] },
  };
}

/** Home inbox vs Incoming alarms, matching the mobile tabs. */
export type InboxLane = "home" | "alarm";

export type InboxMessage = {
  id: string;
  type: string;
  lane: InboxLane;
  body: string;
  subject: string | null;
  images: string[];
  /** Button shown under the message, e.g. "View product" on an MDTMS listing. */
  link: { url: string; label: string } | null;
  zoneId: string;
  zoneLabel: string;
  senderId: number | null;
  senderName: string;
  senderOnline: boolean | null;
  createdAt: string;
};

const ALARM_TYPES = new Set([
  "SENSOR",
  "PANIC",
  "NS_PANIC",
  "UNKNOWN",
  "WELLNESS_CHECK",
]);

function readText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function readTime(value: unknown): string {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : date.toISOString();
  }
  return "";
}

function extractMessageRows(data: unknown): unknown[] {
  if (Array.isArray(data)) return data;
  if (!data || typeof data !== "object") return [];
  const row = data as Record<string, unknown>;
  for (const key of ["items", "messages", "results", "data"]) {
    if (Array.isArray(row[key])) return row[key] as unknown[];
  }
  return [];
}

function isMessageImageUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("data:image/")
  );
}

function readImages(source: unknown): string[] {
  if (!Array.isArray(source)) return [];
  const urls: string[] = [];
  for (const item of source) {
    const candidate =
      item && typeof item === "object" && !Array.isArray(item)
        ? (item as { url?: unknown }).url
        : item;
    if (isMessageImageUrl(candidate) && urls.length < 5) urls.push(candidate.trim());
  }
  return urls;
}

function extractImages(row: Record<string, unknown>, msg: Record<string, unknown> | null): string[] {
  const rawPayload =
    row.raw_payload && typeof row.raw_payload === "object" && !Array.isArray(row.raw_payload)
      ? (row.raw_payload as Record<string, unknown>)
      : null;
  const nested =
    rawPayload?.msg && typeof rawPayload.msg === "object" && !Array.isArray(rawPayload.msg)
      ? (rawPayload.msg as Record<string, unknown>)
      : null;
  const metadata =
    row.metadata && typeof row.metadata === "object" && !Array.isArray(row.metadata)
      ? (row.metadata as Record<string, unknown>)
      : null;
  const metadataMsg =
    metadata?.msg && typeof metadata.msg === "object" && !Array.isArray(metadata.msg)
      ? (metadata.msg as Record<string, unknown>)
      : null;
  for (const source of [
    row.images,
    msg?.images,
    rawPayload?.images,
    nested?.images,
    metadataMsg?.images,
  ]) {
    const urls = readImages(source);
    if (urls.length) return urls;
  }
  return [];
}

function readObjectField(source: unknown, key: string): Record<string, unknown> | null {
  if (!source || typeof source !== "object" || Array.isArray(source)) return null;
  const value = (source as Record<string, unknown>)[key];
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

/** Only plain web links become buttons: never javascript: or other schemes. */
function extractLink(
  row: Record<string, unknown>,
  msg: Record<string, unknown> | null
): { url: string; label: string } | null {
  const rawPayload = readObjectField(row, "raw_payload");
  for (const source of [
    row, // the message list sends link_url / link_label as top-level fields
    msg,
    readObjectField(row, "body_json"),
    readObjectField(rawPayload, "msg"),
    readObjectField(row, "metadata") ? readObjectField(readObjectField(row, "metadata"), "msg") : null,
  ]) {
    const url = readText(source?.link_url);
    if (!url) continue;
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") continue;
    } catch {
      continue;
    }
    return { url, label: readText(source?.link_label).slice(0, 40) || "Open link" };
  }
  return null;
}

function laneForType(type: string): InboxLane | null {
  const upper = type.toUpperCase();
  if (upper === "PERMISSION") return null;
  if (ALARM_TYPES.has(upper)) return "alarm";
  return "home";
}

function normalizeInboxMessage(raw: unknown): InboxMessage | null {
  if (!raw || typeof raw !== "object") return null;
  const row = raw as Record<string, unknown>;
  const type = (readText(row.type) || readText(row.message_type) || "MESSAGE").toUpperCase();
  const lane = laneForType(type);
  if (!lane) return null;
  const senderRaw = Number(row.sender_id ?? row.senderId);
  const senderId = Number.isFinite(senderRaw) && senderRaw > 0 ? Math.trunc(senderRaw) : null;
  const msg =
    row.msg && typeof row.msg === "object" && !Array.isArray(row.msg)
      ? (row.msg as Record<string, unknown>)
      : null;
  const subject = readText(row.subject) || readText(msg?.subject) || null;
  const description = readText(msg?.description);
  const bodyText = readText(row.message) || readText(row.text) || description;
  const body = subject && bodyText === subject && description ? description : bodyText;
  const images = extractImages(row, msg);
  const zoneId = readText(row.zone_id) || readText(row.zoneId);
  const zoneLabel =
    readText(row.relevant_zone_label) ||
    readText(row.relevantZoneLabel) ||
    readText(row.relevant_zone_name) ||
    zoneId ||
    "Zone";
  const createdAt = readTime(row.created_at) || readTime(row.createdAt);
  const id = row.id == null ? "" : String(row.id);
  if (!id || !createdAt) return null;
  return {
    id,
    type,
    lane,
    body: body || (images.length ? "" : subject || ""),
    subject: subject && subject !== body ? subject : null,
    images,
    link: extractLink(row, msg),
    zoneId: zoneId || zoneLabel,
    zoneLabel,
    senderId,
    senderName: readText(row.broadcast_name) || readText(row.broadcastName),
    senderOnline: typeof row.sender_online === "boolean" ? row.sender_online : null,
    createdAt,
  };
}

/** Inbox for this account: mobile Home messages plus incoming alarms. */
export async function listInboxMessages(ownerId: number) {
  const messages: InboxMessage[] = [];
  let error: string | null = null;
  const pageSize = 100;
  for (let page = 0; page < 6; page += 1) {
    const result = await request<unknown>({
      method: "GET",
      path: `/messages?owner_id=${encodeURIComponent(String(ownerId))}&skip=${page * pageSize}&limit=${pageSize}`,
    });
    if (result.error) {
      error = result.error;
      break;
    }
    const rows = extractMessageRows(result.data);
    for (const row of rows) {
      const message = normalizeInboxMessage(row);
      if (message) messages.push(message);
    }
    if (rows.length < pageSize) break;
    if (messages.length >= 60) break;
  }
  messages.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
  return { messages, error };
}

export type AccessHistoryItem = {
  id: string;
  body: string;
  zoneId: string;
  zoneLabel: string;
  senderName: string;
  createdAt: string;
};

function normalizeAccessHistory(raw: unknown): AccessHistoryItem | null {
  if (!raw || typeof raw !== "object") return null;
  const row = raw as Record<string, unknown>;
  const type = (readText(row.type) || readText(row.message_type)).toUpperCase();
  if (type !== "PERMISSION") return null;
  const msg =
    row.msg && typeof row.msg === "object" && !Array.isArray(row.msg)
      ? (row.msg as Record<string, unknown>)
      : null;
  const metadata =
    row.metadata && typeof row.metadata === "object" && !Array.isArray(row.metadata)
      ? (row.metadata as Record<string, unknown>)
      : null;
  const status =
    readText(metadata?.status) ||
    readText(metadata?.state) ||
    readText(row.status);
  const body =
    readText(row.message) ||
    readText(row.text) ||
    readText(msg?.description) ||
    readText(msg?.text) ||
    (status ? `Permission ${status}` : "(Permission traffic)");
  const zoneId = readText(row.zone_id) || readText(row.zoneId);
  const zoneLabel =
    readText(row.relevant_zone_label) ||
    readText(row.relevantZoneLabel) ||
    readText(row.relevant_zone_name) ||
    zoneId ||
    "Zone";
  const createdAt = readTime(row.created_at) || readTime(row.createdAt);
  const id = row.id == null ? "" : String(row.id);
  if (!id || !createdAt) return null;
  return {
    id,
    body,
    zoneId: zoneId || zoneLabel,
    zoneLabel,
    senderName: readText(row.broadcast_name) || readText(row.broadcastName) || "Guest",
    createdAt,
  };
}

/** Guest access permission messages, newest first. */
export async function listAccessHistory(ownerId: number) {
  const items: AccessHistoryItem[] = [];
  let error: string | null = null;
  const pageSize = 100;
  for (let page = 0; page < 6; page += 1) {
    const result = await request<unknown>({
      method: "GET",
      path: `/messages?owner_id=${encodeURIComponent(String(ownerId))}&skip=${page * pageSize}&limit=${pageSize}`,
    });
    if (result.error) {
      error = result.error;
      break;
    }
    const rows = extractMessageRows(result.data);
    for (const row of rows) {
      const item = normalizeAccessHistory(row);
      if (item) items.push(item);
    }
    if (rows.length < pageSize) break;
  }
  items.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
  return { items, error };
}

export async function uploadMessageImage(imageDataUrl: string) {
  return request<{ url: string }>({
    method: "POST",
    path: "/me/media",
    body: { image: imageDataUrl },
  });
}

export type ChatGuest = {
  id: string;
  name: string;
  status: "PENDING" | "ARRIVED" | "APPROVED" | "REJECTED";
  expectation: "expected" | "unexpected";
  created_at?: string;
};

export async function listChatGuests(zoneId: string) {
  const result = await request<unknown>({
    method: "GET",
    path: "/api/access/guest-requests",
    params: { zone_id: zoneId },
  });
  const raw = result.data;
  const list = Array.isArray(raw)
    ? raw
    : raw && typeof raw === "object" && Array.isArray((raw as { items?: unknown[] }).items)
      ? (raw as { items: unknown[] }).items
      : [];
  const guests = list
    .map((item) => normalizeChatGuest(item))
    .filter((row): row is ChatGuest => row != null)
    .sort(compareChatGuests);
  return { ...result, data: guests };
}

export async function sendChatMessage(payload: {
  guestId: string;
  message: string;
  zoneId: string;
  broadcastName: string;
  images?: string[];
}) {
  const images = (payload.images ?? []).filter((url) => url.trim()).slice(0, 5);
  const msg: Record<string, unknown> = {
    ...(payload.broadcastName.trim() ? { broadcast_name: payload.broadcastName.trim() } : {}),
    ...(images.length ? { images } : {}),
  };
  return request<unknown>({
    method: "POST",
    path: "/messages",
    body: {
      guest_id: payload.guestId,
      message: payload.message || (images.length ? " " : payload.message),
      message_type: "CHAT",
      visibility: "private",
      zone_id: payload.zoneId,
      ...(payload.broadcastName.trim() ? { broadcast_name: payload.broadcastName.trim() } : {}),
      ...(Object.keys(msg).length ? { msg } : {}),
    },
  });
}

function normalizeChatGuest(raw: unknown): ChatGuest | null {
  if (!raw || typeof raw !== "object") return null;
  const row = raw as Record<string, unknown>;
  const guestId = String(row.guest_id ?? row.guestId ?? "").trim();
  const idRaw = row.id ?? row.request_id;
  const id = idRaw != null && String(idRaw).trim() ? String(idRaw).trim() : guestId;
  if (!id && !guestId) return null;
  const statusRaw = String(row.approval_status ?? row.status ?? "").toUpperCase();
  const status: ChatGuest["status"] =
    statusRaw === "APPROVED" || statusRaw === "GRANTED"
      ? "APPROVED"
      : statusRaw === "REJECTED" || statusRaw === "DENIED"
        ? "REJECTED"
        : statusRaw === "ARRIVED"
          ? "ARRIVED"
          : "PENDING";
  const kind = String(row.kind ?? row.expectation ?? "").toLowerCase();
  const createdRaw = row.created_at ?? row.arrived_at;
  return {
    id: guestId || id,
    name: String(row.guest_name ?? row.name ?? "Guest").trim() || "Guest",
    status,
    expectation:
      kind.includes("unexpected") || row.unexpected === true ? "unexpected" : "expected",
    created_at: typeof createdRaw === "string" ? createdRaw : undefined,
  };
}

function compareChatGuests(a: ChatGuest, b: ChatGuest): number {
  const rank = (status: ChatGuest["status"]) =>
    status === "PENDING" ? 0 : status === "ARRIVED" ? 1 : status === "APPROVED" ? 2 : 3;
  const byStatus = rank(a.status) - rank(b.status);
  if (byStatus !== 0) return byStatus;
  const time = (value?: string) => {
    const parsed = value ? new Date(value).getTime() : Number.POSITIVE_INFINITY;
    return Number.isFinite(parsed) ? parsed : Number.POSITIVE_INFINITY;
  };
  return time(a.created_at) - time(b.created_at);
}

export async function propagateMessage(payload: {
  type: MessageType;
  hid: string;
  msg: Record<string, unknown>;
  position?: MessagePosition;
  receiver_owner_id?: number;
  zone_record_id?: number;
  zone_record_ids?: number[];
}) {
  return request<PropagationResult>({
    method: "POST",
    path: "/message-feature/messages/propagate",
    body: payload,
  });
}
