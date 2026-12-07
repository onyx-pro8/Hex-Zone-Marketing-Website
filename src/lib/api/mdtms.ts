import { request } from "./client";

/** Sign in to MDTMS (Multi-Driver Transport) with this Safe Zone Patrol account. */
export type MdtmsClientInfo = {
  client_id: string;
  name: string;
  valid: boolean;
};

export type MdtmsConnectResult = {
  redirect_url: string;
  expires_in: number;
};

export function checkMdtmsClient(clientId: string, redirectUri: string) {
  return request<MdtmsClientInfo>({
    path: "/mdtms/client",
    params: { client_id: clientId, redirect_uri: redirectUri },
    auth: false,
  });
}

export function approveMdtmsSignIn(clientId: string, redirectUri: string, state: string) {
  return request<MdtmsConnectResult>({
    method: "POST",
    path: "/mdtms/connect",
    body: { client_id: clientId, redirect_uri: redirectUri, state },
  });
}
