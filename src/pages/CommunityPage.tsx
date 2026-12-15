import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  memberPresenceSnapshot,
  parseMemberPresenceEvent,
  subscribeRealtimeMessages,
  subscribeRealtimeStatus,
} from "../lib/realtime";
import { Check, Crown, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { CommunityMap } from "../components/CommunityMap";
import { PageHero } from "../components/PageHero";
import {
  getCommunalWelcome,
  joinCommunalId,
  leaveCommunalId,
  listCommunalIds,
  listCommunalIdsPublic,
  listMembersForCommunalId,
  listZonesForCommunalId,
  previewCommunalId,
  validateCommunalIdPublic,
  type CommunalIdRow,
  type CommunalJoinedMember,
  type CommunalZone,
} from "../lib/api/communal";
import {
  getMembers,
  updateMemberLocation,
  type Member,
} from "../lib/api/members";
import {
  colorForZoneType,
  focusTargetForZone,
  readZoneCenter,
  summarizeZone,
  zoneToMapShape,
  type MapFocusTarget,
  type MapZoneShape,
} from "../lib/zoneMap";
import { toast } from "../lib/toast";

type CommunityPerson = {
  id: string;
  name: string;
  email?: string;
  address?: string;
  role?: string;
  online?: boolean;
  lastSeen?: string | null;
  avatarUrl?: string | null;
  location: { latitude: number; longitude: number } | null;
  locationKind: "live" | "zone" | null;
  zoneNames: string[];
};

type CreatorInfo = {
  id: string | null;
  name: string;
  networkId?: string | null;
  createdAt?: string | null;
  email?: string;
  address?: string;
  role?: string;
  online?: boolean;
  lastSeen?: string | null;
  avatarUrl?: string | null;
  location: { latitude: number; longitude: number } | null;
  locationKind: "live" | "zone" | null;
  zoneNames: string[];
};

function normalizeCommunalId(value: string | null | undefined): string {
  return String(value ?? "").trim().toUpperCase();
}

/** Every registered Communal ID. Joined and created IDs stay in the list with the rest. */
function communalOptionsForUser(rows: CommunalIdRow[]): CommunalIdRow[] {
  const seen = new Set<string>();
  const options: CommunalIdRow[] = [];
  for (const row of rows) {
    const referenceId = normalizeCommunalId(row.reference_id);
    if (!referenceId || seen.has(referenceId)) continue;
    seen.add(referenceId);
    options.push({ ...row, reference_id: referenceId });
  }
  options.sort((a, b) => a.reference_id.localeCompare(b.reference_id));
  return options;
}

function welcomeStorageKey(userId: string, communalId: string): string {
  return `szp-community-welcome:${userId}:${normalizeCommunalId(communalId)}`;
}

function readStoredWelcome(userId: string | null, communalId: string | null): string {
  if (!userId || !communalId) return "";
  try {
    const stored = localStorage.getItem(welcomeStorageKey(userId, communalId));
    if (!stored || stored === "dismissed") return "";
    return stored;
  } catch {
    return "";
  }
}

function storeWelcome(userId: string | null, communalId: string | null, welcome: string): void {
  if (!userId || !communalId) return;
  try {
    localStorage.setItem(welcomeStorageKey(userId, communalId), welcome);
  } catch {
    /* ignore storage failures */
  }
}

/** Leaving a community forgets its welcome, so joining it again starts fresh. */
function forgetStoredWelcome(userId: string | null, communalId: string | null): void {
  if (!userId || !communalId) return;
  try {
    localStorage.removeItem(welcomeStorageKey(userId, communalId));
  } catch {
    /* ignore storage failures */
  }
}

function chooseCommunalId(
  current: string | null,
  options: CommunalIdRow[],
  profileId: string | null | undefined,
): string | null {
  if (options.length === 0) return null;
  const currentId = normalizeCommunalId(current);
  if (options.some((row) => row.reference_id === currentId)) return currentId;
  const joined = normalizeCommunalId(profileId);
  const preferred = options.find((row) => row.reference_id === joined);
  return (preferred ?? options[0])!.reference_id;
}

function zoneOwnerId(zone: CommunalZone): string | null {
  if (zone.owner_id != null) return String(zone.owner_id);
  if (zone.creator_id != null) return String(zone.creator_id);
  return null;
}

function cleanOwnerName(value: string | null | undefined, fallback: string): string {
  const ownerName = String(value ?? "").trim();
  if (ownerName && !/^owner\s*#?\d+$/i.test(ownerName)) return ownerName;
  return fallback;
}

function visibleName(
  broadcast: string | null | undefined,
  accountName: string | null | undefined,
  fallback: string,
): string {
  const alias = String(broadcast ?? "").trim();
  if (alias) return alias;
  return cleanOwnerName(accountName, fallback);
}

function joinedMemberToPerson(row: CommunalJoinedMember): CommunityPerson {
  return {
    id: String(row.id),
    name: visibleName(row.broadcast_name, row.name, "Member"),
    email: row.email ?? undefined,
    address: row.address ?? undefined,
    role: row.role ?? undefined,
    online: row.online,
    lastSeen: row.lastSeen ?? null,
    avatarUrl: row.avatar_url ?? null,
    location: row.location ?? null,
    locationKind: row.location ? "live" : null,
    zoneNames: [],
  };
}

function buildCreatorInfo(
  registry: CommunalIdRow | undefined,
  members: Member[],
  zones: CommunalZone[],
): CreatorInfo | null {
  if (!registry) return null;
  const creatorId =
    registry.creator_id != null ? String(registry.creator_id) : null;
  const member = creatorId
    ? members.find((row) => row.id === creatorId)
    : undefined;

  const zoneNames: string[] = [];
  let location: CreatorInfo["location"] = member?.location ?? null;
  let locationKind: CreatorInfo["locationKind"] = member?.location
    ? "live"
    : null;

  for (const zone of zones) {
    const ownerId = zoneOwnerId(zone);
    if (creatorId && ownerId !== creatorId) continue;
    if (!creatorId) continue;
    const zoneName =
      typeof zone.name === "string" && zone.name.trim()
        ? zone.name.trim()
        : `Zone ${zone.id}`;
    if (!zoneNames.includes(zoneName)) zoneNames.push(zoneName);
    if (!location) {
      const center = readZoneCenter(zone);
      if (center) {
        location = { latitude: center[0], longitude: center[1] };
        locationKind = "zone";
      }
    }
  }

  const name = visibleName(
    registry.creator_broadcast_name || member?.broadcast_name,
    cleanOwnerName(registry.creator_name, "") || member?.name,
    creatorId ? `Creator ${creatorId}` : "Unknown creator",
  );

  return {
    id: creatorId,
    name,
    networkId: registry.network_id || null,
    createdAt: registry.created_at ?? null,
    email: member?.email,
    address: member?.address,
    role: member?.role,
    online: member?.online,
    lastSeen: member?.lastSeen,
    avatarUrl: member?.avatar_url ?? null,
    location,
    locationKind,
    zoneNames,
  };
}

function PresenceBadge({ online }: { online?: boolean }) {
  const isOnline = online === true;
  return (
    <span
      className={`community-presence${isOnline ? " is-online" : " is-offline"}`}
      title={isOnline ? "Online" : "Offline"}
    >
      <span className="community-presence__dot" aria-hidden="true" />
      {isOnline ? "Online" : "Offline"}
    </span>
  );
}

function withLivePresence<T extends { id: string; online?: boolean }>(rows: T[]): T[] {
  const snap = memberPresenceSnapshot();
  if (snap.size === 0) return rows;
  let changed = false;
  const next = rows.map((row) => {
    const id = Number(row.id);
    if (!snap.has(id)) return row;
    const online = snap.get(id) === true;
    if (row.online === online) return row;
    changed = true;
    return { ...row, online };
  });
  return changed ? next : rows;
}

function CommunalIdPicker({
  options,
  value,
  onChange,
}: {
  options: CommunalIdRow[];
  value: string | null;
  onChange: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current =
    options.find((row) => row.reference_id === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      className={`community-picker${open ? " is-open" : ""}`}
      ref={rootRef}
    >
      <span className="community-picker__label" id="communal-picker-label">
        Communal ID
      </span>
      <button
        type="button"
        className="community-picker__button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby="communal-picker-label"
        onClick={() => setOpen((currentOpen) => !currentOpen)}
      >
        {current?.reference_id ?? "Select"}
      </button>
      {open ? (
        <ul
          className="community-picker__menu"
          role="listbox"
          aria-labelledby="communal-picker-label"
        >
          {options.map((row) => {
            const selected = row.reference_id === value;
            const zones = row.zone_count ?? 0;
            return (
              <li key={row.reference_id} role="none">
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={`community-picker__option${selected ? " is-selected" : ""}`}
                  onClick={() => {
                    onChange(row.reference_id);
                    setOpen(false);
                  }}
                >
                  <span className="community-picker__id">{row.reference_id}</span>
                  <span className="community-picker__meta">
                    {zones} neighbourhood{zones === 1 ? "" : "s"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

export function CommunityPage() {
  const { user, token, loading: authLoading, refreshUser } = useAuth();
  const [communalRows, setCommunalRows] = useState<CommunalIdRow[]>([]);
  const [zones, setZones] = useState<CommunalZone[]>([]);
  const [joinedMembers, setJoinedMembers] = useState<CommunalJoinedMember[]>(
    [],
  );
  const [networkMembers, setNetworkMembers] = useState<Member[]>([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  // The Communal ID whose zones and joined members have finished loading.
  const [detailLoadedFor, setDetailLoadedFor] = useState<string | null>(null);
  const [pickedCommunalId, setPickedCommunalId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [socketEpoch, setSocketEpoch] = useState(0);
  const [socketOpen, setSocketOpen] = useState(false);
  const [welcomeMessage, setWelcomeMessage] = useState("");
  // The community whose welcome was closed with its X; picking a community shows it again.
  const [welcomeClosedFor, setWelcomeClosedFor] = useState<string | null>(null);
  const [joining, setJoining] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [focus, setFocus] = useState<MapFocusTarget | null>(null);

  const meId = user?.id != null ? String(user.id) : null;
  const profileCommunalId = user?.communalId ?? user?.communal_id;
  const profileJoinedIds = user?.joinedCommunalIds ?? user?.joined_communal_ids ?? [];
  const [sessionJoinedIds, setSessionJoinedIds] = useState<string[]>([]);
  const communalOptions = useMemo(
    () => communalOptionsForUser(communalRows),
    [communalRows],
  );
  const communalId = pickedCommunalId;

  const signedIn = Boolean(token);

  useEffect(() => {
    if (authLoading || token) return;
    let cancelled = false;

    async function loadPublicCatalog() {
      setCatalogLoading(true);
      setError("");
      const communalRes = await listCommunalIdsPublic();
      if (cancelled) return;
      if (communalRes.error) setError(communalRes.error);
      const rows = communalRes.data ?? [];
      setCommunalRows(rows);
      setNetworkMembers([]);
      setPickedCommunalId((current) => chooseCommunalId(current, communalOptionsForUser(rows), null));
      setCatalogLoading(false);
    }

    void loadPublicCatalog();
    return () => {
      cancelled = true;
    };
  }, [authLoading, token]);

  useEffect(() => {
    if (authLoading || !token) return;
    let cancelled = false;

    async function loadCatalog(isRefresh = false) {
      if (!isRefresh) {
        setCatalogLoading(true);
        setError("");
      }
      const [communalRes, networkRes] = await Promise.all([
        listCommunalIds(),
        getMembers(),
      ]);
      if (cancelled) return;
      if (communalRes.error && !isRefresh) setError(communalRes.error);
      const rows = communalRes.data ?? [];
      setCommunalRows(rows);
      setNetworkMembers(withLivePresence(networkRes.data ?? []));
      setPickedCommunalId((current) =>
        chooseCommunalId(current, communalOptionsForUser(rows), profileCommunalId),
      );
      setCatalogLoading(false);
    }

    void loadCatalog(socketEpoch > 0);
    const timer = window.setInterval(() => {
      void loadCatalog(true);
    }, 20000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [authLoading, token, meId, profileCommunalId, socketEpoch]);

  useEffect(() => {
    if (authLoading || token || !communalId) {
      if (!authLoading && !token && !communalId) {
        setZones([]);
        setJoinedMembers([]);
        setDetailLoading(false);
      }
      return;
    }
    let cancelled = false;

    async function loadPreview() {
      setDetailLoading(true);
      setError("");
      const result = await previewCommunalId(communalId!);
      if (cancelled) return;
      if (result.data) {
        setZones(result.data.zones ?? []);
        setJoinedMembers([]);
      } else {
        const validated = await validateCommunalIdPublic(communalId!);
        if (cancelled) return;
        const summaries = validated.data?.zones ?? [];
        if (summaries.length > 0 || validated.data?.exists) {
          setZones(
            summaries.map((zone) => ({
              id: zone.id,
              zone_id: zone.zone_id,
              name: zone.name,
              type: zone.type,
              owner_id: zone.owner_id,
              owner_name: zone.owner_name,
            })),
          );
          setJoinedMembers([]);
        } else {
          setError(result.error || validated.error || "Could not load this community.");
          setZones([]);
          setJoinedMembers([]);
        }
      }
      setDetailLoading(false);
    }

    void loadPreview();
    return () => {
      cancelled = true;
    };
  }, [authLoading, token, communalId]);

  useEffect(() => {
    if (!token) return;
    if (!communalId) {
      setZones([]);
      setJoinedMembers([]);
      setDetailLoading(false);
      return;
    }
    let cancelled = false;

    async function loadDetail(isRefresh = false) {
      if (!isRefresh) {
        setDetailLoading(true);
        setError("");
      }
      const [zonesRes, joinedRes] = await Promise.all([
        listZonesForCommunalId(communalId!),
        listMembersForCommunalId(communalId!),
      ]);
      if (cancelled) return;
      if (zonesRes.error) {
        if (!isRefresh) {
          setError(zonesRes.error);
          setZones([]);
        }
      } else {
        setZones(zonesRes.data ?? []);
      }
      if (joinedRes.error) {
        if (!isRefresh && !zonesRes.error) setError(joinedRes.error);
        if (!isRefresh) setJoinedMembers([]);
      } else {
        setJoinedMembers(withLivePresence(joinedRes.data ?? []));
      }
      setDetailLoading(false);
      setDetailLoadedFor(communalId);
    }

    void loadDetail(false);
    const timer = window.setInterval(() => {
      void loadDetail(true);
    }, 20000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [token, communalId]);

  useEffect(() => {
    if (!token) return;
    return subscribeRealtimeStatus((status) => {
      const open = status === "open";
      setSocketOpen(open);
      if (open) setSocketEpoch((n) => n + 1);
    });
  }, [token]);

  // Welcome messages are only shown to the person who joins (see joinCommunity),
  // so welcome events about other people are not displayed here.
  useEffect(() => {
    if (!token) return;
    return subscribeRealtimeMessages((raw) => {
      const evt = parseMemberPresenceEvent(raw);
      if (!evt) return;
      const id = String(evt.ownerId);
      const patch = <T extends { id: string; online?: boolean }>(rows: T[]): T[] => {
        let changed = false;
        const next = rows.map((row) => {
          if (row.id !== id || row.online === evt.online) return row;
          changed = true;
          return { ...row, online: evt.online };
        });
        return changed ? next : rows;
      };
      setJoinedMembers(patch);
      setNetworkMembers(patch);
    });
  }, [token, meId]);

  useEffect(() => {
    setWelcomeMessage(readStoredWelcome(meId, communalId));
    setWelcomeClosedFor(null);
  }, [meId, communalId]);

  // Publish this browser's GPS so presence/location stay fresh while viewing.
  useEffect(() => {
    if (!token || !navigator.geolocation) return;

    function ping() {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          void updateMemberLocation({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          });
        },
        () => {
          /* ignore permission / timeout */
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
      );
    }

    ping();
    const timer = window.setInterval(ping, 60000);
    return () => window.clearInterval(timer);
  }, [token]);

  const registryMeta = useMemo(
    () =>
      communalRows.find(
        (row) =>
          String(row.reference_id ?? "").trim().toUpperCase() === communalId,
      ),
    [communalRows, communalId],
  );

  // Every zone listed here is tagged with the selected Communal ID, so each one
  // is labelled "COMMUNAL_ID (Zone name)" in the list and on the map.
  const mapZones = useMemo(
    () =>
      zones
        .map((zone) => zoneToMapShape(zone))
        .filter((zone): zone is MapZoneShape => zone != null)
        .map((zone) => {
          if (!communalId) return zone;
          const zoneName = String(zone.raw.name ?? "").trim();
          return { ...zone, name: zoneName ? `${communalId} (${zoneName})` : communalId };
        }),
    [zones, communalId],
  );

  // The legend dot uses the colours the neighbourhoods are drawn in on the map
  // (one colour per zone type), so it is not confused with the green Online dot.
  const neighbourhoodLegendStyle = useMemo(() => {
    const colors = [...new Set(mapZones.map((zone) => zone.color))];
    if (colors.length === 0) colors.push(colorForZoneType("geofence"));
    const step = 100 / colors.length;
    const swatch =
      colors.length === 1
        ? colors[0]
        : `conic-gradient(${colors
            .map((color, index) => `${color} ${index * step}% ${(index + 1) * step}%`)
            .join(", ")})`;
    return { "--legend-swatch": swatch, "--legend-ring": colors[0] } as CSSProperties;
  }, [mapZones]);

  const people = useMemo(() => {
    const snap = memberPresenceSnapshot();
    const rows = joinedMembers.map((row) => {
      const person = joinedMemberToPerson(row);
      if (socketOpen && meId && person.id === meId) {
        return { ...person, online: true };
      }
      const id = Number(person.id);
      if (snap.has(id)) return { ...person, online: snap.get(id) === true };
      return person;
    });
    // Put the signed-in user first when they are a joined member.
    rows.sort((a, b) => {
      if (meId && a.id === meId) return -1;
      if (meId && b.id === meId) return 1;
      return a.name.localeCompare(b.name);
    });
    return rows;
  }, [joinedMembers, meId, socketOpen]);

  const creator = useMemo(() => {
    const info = buildCreatorInfo(registryMeta, networkMembers, zones);
    if (!info) return info;
    if (socketOpen && meId && info.id === meId) {
      return { ...info, online: true };
    }
    const snap = memberPresenceSnapshot();
    const id = Number(info.id);
    if (info.id && snap.has(id)) {
      return { ...info, online: snap.get(id) === true };
    }
    return info;
  }, [registryMeta, networkMembers, zones, socketOpen, meId]);

  const myAvatar = user?.avatar_url ?? user?.avatarUrl ?? null;
  const mapMembers = useMemo(() => {
    if (!signedIn) return [];
    const avatarFor = (id: string, fallback?: string | null) =>
      meId && id === meId && myAvatar ? myAvatar : (fallback ?? null);
    const pins = people
      .filter((person) => person.location)
      .map((person) => ({
        id: person.id,
        name: person.name,
        location: person.location,
        online: person.online === true,
        avatarUrl: avatarFor(person.id, person.avatarUrl),
      }));
    if (
      creator?.id &&
      creator.location &&
      !pins.some((pin) => pin.id === creator.id)
    ) {
      pins.push({
        id: creator.id,
        name: creator.name,
        location: creator.location,
        online: creator.online === true,
        avatarUrl: avatarFor(creator.id, creator.avatarUrl),
      });
    }
    return pins;
  }, [signedIn, people, creator, meId, myAvatar]);

  function selectZone(zone: MapZoneShape) {
    setFocus(focusTargetForZone(zone));
  }

  function selectPerson(person: CommunityPerson) {
    if (!signedIn || !person.location) return;
    setFocus({
      kind: "point",
      center: [person.location.latitude, person.location.longitude],
      zoom: 15,
      key: `user-${person.id}-${Date.now()}`,
    });
  }

  function selectCommunalId(nextId: string) {
    const id = normalizeCommunalId(nextId);
    if (!id || id === communalId) return;
    setPickedCommunalId(id);
    setFocus(null);
    setZones([]);
    setJoinedMembers([]);
  }

  function dismissWelcome() {
    setWelcomeClosedFor(communalId);
  }

  async function joinCommunity() {
    if (!communalId || joining) return;
    setJoining(true);
    setError("");
    const result = await joinCommunalId(communalId);
    setJoining(false);
    if (result.error || !result.data) {
      const message = result.error || "Could not join this community.";
      setError(message);
      toast.error(message, { title: "Could not join" });
      return;
    }
    setSessionJoinedIds((current) =>
      current.includes(communalId) ? current : [...current, communalId],
    );
    await refreshUser();
    const joined = await listMembersForCommunalId(communalId);
    if (joined.data) setJoinedMembers(withLivePresence(joined.data));
    const welcome = (result.data.welcome_message || "").trim();
    // The server sends a welcome for every new join, including joining again
    // after leaving, so it is shown even when an earlier one was closed.
    if (!result.data.already_joined && welcome && meId) {
      storeWelcome(meId, communalId, welcome);
      setWelcomeMessage(welcome);
      setWelcomeClosedFor(null);
      toast.success(welcome, { title: "Welcome", duration: 4500 });
    }
  }

  async function leaveCommunity() {
    if (!communalId || leaving) return;
    const confirmed = window.confirm(
      `Leave ${communalId}? Its neighbourhoods leave your Zones map and the primary zones it counts as are freed.`,
    );
    if (!confirmed) return;
    setLeaving(true);
    setError("");
    const result = await leaveCommunalId(communalId);
    setLeaving(false);
    if (result.error || !result.data) {
      const message = result.error || "Could not leave this community.";
      setError(message);
      toast.error(message, { title: "Could not leave" });
      return;
    }
    const leftId = normalizeCommunalId(communalId);
    forgetStoredWelcome(meId, leftId);
    setWelcomeMessage("");
    setSessionJoinedIds((current) =>
      current.filter((value) => normalizeCommunalId(value) !== leftId),
    );
    await refreshUser();
    const members = await listMembersForCommunalId(communalId);
    if (members.data) setJoinedMembers(withLivePresence(members.data));
    toast.success(`You left ${communalId}.`);
  }

  const loading = catalogLoading || detailLoading;
  const heroTitle =
    catalogLoading && !communalId
      ? "Community"
      : communalId
        ? communalId
        : "No Communal ID yet";
  const createdHere =
    meId != null &&
    ((registryMeta?.creator_id != null && String(registryMeta.creator_id) === meId) ||
      zones.some((zone) => zoneOwnerId(zone) === meId));
  const joinedIds = new Set<string>(
    [...profileJoinedIds, profileCommunalId ?? "", ...sessionJoinedIds]
      .map((value) => normalizeCommunalId(value))
      .filter(Boolean),
  );
  const joinedHere =
    Boolean(communalId) &&
    (joinedIds.has(normalizeCommunalId(communalId)) ||
      people.some((person) => person.id === meId));
  // The welcome message shows only while you belong to the community, so
  // leaving it anywhere (here or on the Zones page) takes the message away.
  // It stays on screen until its X is clicked, and comes back each time the
  // community is picked again.
  const showWelcome = Boolean(welcomeMessage) && joinedHere && welcomeClosedFor !== communalId;
  // The message saved in this browser shows at once; the server's copy also
  // covers a community joined on another device or in the app.
  useEffect(() => {
    if (!signedIn || !joinedHere || !communalId || !meId) return;
    let cancelled = false;
    void getCommunalWelcome(communalId).then((result) => {
      const welcome = (result.data?.welcome_message || "").trim();
      if (cancelled || !welcome) return;
      storeWelcome(meId, communalId, welcome);
      setWelcomeMessage(welcome);
    });
    return () => {
      cancelled = true;
    };
  }, [signedIn, joinedHere, communalId, meId]);
  // Join / Joined / Creator stays hidden until the profile and this community's
  // zones and members have loaded, so it does not flash the wrong state.
  const membershipReady =
    signedIn && meId != null && communalId != null && detailLoadedFor === communalId;
  const heroLead = communalId
    ? signedIn
      ? "Creator, members, and neighbourhoods for this community."
      : "Creator and neighbourhoods for this community."
    : catalogLoading
      ? "Communities you can look through."
      : "No communities are registered yet.";

  return (
    <main id="main">
      <PageHero
        eyebrow="Community"
        title={heroTitle}
        lead={heroLead}
        aside={
          <div className="community-hero-aside">
            {communalOptions.length > 0 ? (
              <CommunalIdPicker
                options={communalOptions}
                value={communalId}
                onChange={selectCommunalId}
              />
            ) : null}
            <div className="community-page__stats" aria-label="Community stats">
              {signedIn ? (
                <div className="community-stat">
                  <span className="community-stat__value">{people.length}</span>
                  <span className="community-stat__label">Joined users</span>
                </div>
              ) : null}
              <div className="community-stat">
                <span className="community-stat__value">{mapZones.length}</span>
                <span className="community-stat__label">Neighbourhoods</span>
              </div>
            </div>
            {membershipReady ? (
              createdHere ? (
                <span className="community-hero-status">
                  <Crown size={16} aria-hidden="true" />
                  Creator
                </span>
              ) : joinedHere ? (
                <span className="community-hero-joined">
                  <span className="community-hero-status">
                    <Check size={16} aria-hidden="true" />
                    Joined
                  </span>
                  <button
                    className="btn btn--ghost"
                    type="button"
                    disabled={leaving}
                    title="Leaving frees the primary zones this community counts as."
                    onClick={() => void leaveCommunity()}
                  >
                    {leaving ? "Leaving…" : "Leave"}
                  </button>
                </span>
              ) : (
                <button
                  className="btn btn--outline"
                  type="button"
                  disabled={joining}
                  title="Each zone of a community you join counts as 1 primary zone toward your zone limit, unless it is already on your Zones list."
                  onClick={() => void joinCommunity()}
                >
                  {joining ? "Joining…" : "Join community"}
                </button>
              )
            ) : null}
            {!signedIn && communalId ? (
              <Link
                className="btn btn--outline"
                to={`/register?communal=${encodeURIComponent(communalId)}`}
              >
                Create free account & Join Community
              </Link>
            ) : null}
          </div>
        }
      />

      <section className="page-section page-section--tint" aria-label="Community workspace">
        <div className="container community-page">
        {/* "Welcome" always stays; only the message under it closes. */}
        <div className="community-welcome-block">
          <h2 className="community-welcome-block__title">Welcome</h2>
          {showWelcome ? (
            <div className="community-welcome" role="status">
              <p>{welcomeMessage}</p>
              <button
                type="button"
                className="community-welcome__close"
                aria-label="Dismiss welcome"
                onClick={dismissWelcome}
              >
                <X size={18} />
              </button>
            </div>
          ) : null}
        </div>
        {!communalId && (authLoading || loading) ? (
          <p className="community-page__status">Loading community…</p>
        ) : null}
        {error ? (
          <p className="community-page__status is-error" role="alert">
            {error}
          </p>
        ) : null}

        {!communalId ? (
          !authLoading && !catalogLoading ? (
          <div className="community-empty">
            <p>No communities are available to join yet.</p>
          </div>
          ) : null
        ) : (
          <div className="community-workspace">
            <div className="community-workspace__main">
              <section className="community-workspace__map" aria-label="Communal map">
                <CommunityMap zones={mapZones} members={mapMembers} focus={focus} />
                <div className="community-map-legend" aria-hidden="true">
                  <span
                    className="community-map-legend__item community-map-legend__item--zone"
                    style={neighbourhoodLegendStyle}
                  >
                    Neighbourhoods
                  </span>
                  {signedIn ? (
                    <>
                      <span className="community-map-legend__item community-map-legend__item--user">
                        Online
                      </span>
                      <span className="community-map-legend__item community-map-legend__item--offline">
                        Offline
                      </span>
                    </>
                  ) : null}
                </div>
              </section>
              <aside className="community-side" aria-label="Community lists">
                {creator ? (
                  <section className="community-creator" aria-labelledby="community-creator-title">
                    <div className="community-panel__head">
                      <h2 className="community-panel__title" id="community-creator-title">
                        Creator
                      </h2>
                      <span className="community-creator__badge">Owner</span>
                    </div>
                    <div className="community-list__item community-creator__item">
                      <span className="community-list__name">{creator.name}</span>
                    </div>
                  </section>
                ) : null}
                {signedIn ? (
                <section className="community-panel" aria-labelledby="community-users-title">
                  <div className="community-panel__head">
                    <h2 className="community-panel__title" id="community-users-title">
                      Joined users
                    </h2>
                    <span className="community-panel__count">{people.length}</span>
                  </div>
                  {people.length === 0 ? (
                    <p className="community-panel__empty">
                      No accounts have joined this Communal ID yet.
                    </p>
                  ) : (
                    <ul className="community-list" role="list">
                      {people.map((person) => (
                        <li key={person.id}>
                          <button
                            type="button"
                            className={`community-list__item${meId != null && person.id === meId ? " is-me" : ""}`}
                            onClick={() => selectPerson(person)}
                          >
                            <span className="community-list__row">
                              <span className="community-list__name">
                                {person.name}
                                {meId != null && person.id === meId ? (
                                  <span className="community-list__you">You</span>
                                ) : null}
                              </span>
                              <PresenceBadge online={person.online} />
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
                ) : null}
                <section className="community-panel" aria-labelledby="community-zones-title">
                  <div className="community-panel__head">
                    <h2 className="community-panel__title" id="community-zones-title">
                      Neighbourhoods
                    </h2>
                    <span className="community-panel__count">{mapZones.length}</span>
                  </div>
                  {mapZones.length === 0 ? (
                    <p className="community-panel__empty">
                      No neighbourhoods attached to this Communal ID.
                    </p>
                  ) : (
                    <ul className="community-list" role="list">
                      {mapZones.map((zone) => (
                        <li key={zone.id}>
                          <button
                            type="button"
                            className="community-list__item"
                            onClick={() => selectZone(zone)}
                          >
                            <span className="community-list__name">{zone.name}</span>
                            <span className="community-list__meta">
                              {summarizeZone(zone.raw)}
                              {zone.ownerName ? ` · ${zone.ownerName}` : ""}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </aside>
            </div>
          </div>
        )}
        </div>
      </section>
    </main>
  );
}
