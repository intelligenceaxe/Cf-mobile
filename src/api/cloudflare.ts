/**
 * Typed client for the Cloudflare API v4 (https://api.cloudflare.com/client/v4).
 *
 * Original implementation written for Cf-mobile against the public API
 * documentation. Auth is a user-supplied API token sent as a Bearer header.
 * Every REST call returns the standard envelope { success, errors, result },
 * which this client normalizes: success resolves with `result`, failure
 * throws an ApiError carrying the first error's code and message.
 */

const API_BASE = 'https://api.cloudflare.com/client/v4';

export class ApiError extends Error {
  readonly code?: number;

  constructor(message: string, code?: number) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
  }
}

export interface TokenVerifyResult {
  id: string;
  status: string;
}

export interface CfUser {
  id: string;
  email: string;
  username?: string;
  first_name?: string | null;
  last_name?: string | null;
  two_factor_authentication_enabled?: boolean;
}

export interface CfAccount {
  id: string;
  name: string;
  type?: string;
  created_on?: string;
}

export interface ZonePlan {
  id: string;
  name: string;
  price?: number;
  currency?: string;
}

export interface Zone {
  id: string;
  name: string;
  status: string;
  paused: boolean;
  type: string;
  plan?: ZonePlan;
  account?: { id: string; name: string };
  name_servers?: string[];
  created_on: string;
  modified_on: string;
}

export type DnsRecordType =
  | 'A'
  | 'AAAA'
  | 'CNAME'
  | 'TXT'
  | 'MX'
  | 'NS'
  | 'SRV'
  | 'CAA';

export interface DnsRecord {
  id: string;
  zone_id: string;
  name: string;
  type: string;
  content: string;
  proxiable: boolean;
  proxied: boolean;
  ttl: number;
  priority?: number;
  created_on: string;
  modified_on: string;
}

export interface DnsRecordInput {
  type: string;
  name: string;
  content: string;
  ttl: number;
  proxied: boolean;
  priority?: number;
}

export type ZoneSettingKey =
  | 'ssl'
  | 'security_level'
  | 'cache_level'
  | 'always_use_https'
  | 'brotli'
  | 'development_mode';

export interface ZoneSetting {
  id: string;
  value: unknown;
  editable?: boolean;
  modified_on?: string | null;
}

export interface AnalyticsDay {
  date: string;
  requests: number;
  bytes: number;
  cachedBytes: number;
  cachedRequests: number;
  threats: number;
  pageViews: number;
  uniques: number;
}

export interface WorkerScript {
  id: string;
  created_on: string;
  modified_on: string;
  usage_model?: string;
}

interface CfErrorBody {
  code: number;
  message: string;
}

interface Envelope<T> {
  success: boolean;
  errors: CfErrorBody[];
  result: T;
  result_info?: {
    page: number;
    per_page: number;
    total_pages: number;
    count: number;
    total_count: number;
  };
}

interface GraphQlResponse {
  data?: {
    viewer?: {
      zones?: Array<{
        httpRequests1dGroups?: Array<{
          dimensions: { date: string };
          sum: {
            requests: number;
            bytes: number;
            cachedBytes: number;
            cachedRequests: number;
            threats: number;
            pageViews: number;
          };
          uniq: { uniques: number };
        }>;
      }>;
    };
  };
  errors?: Array<{ message: string }>;
}

const ANALYTICS_QUERY = `
query ZoneAnalytics($zoneTag: string, $since: Date, $until: Date) {
  viewer {
    zones(filter: { zoneTag: $zoneTag }) {
      httpRequests1dGroups(
        limit: 31
        filter: { date_geq: $since, date_leq: $until }
        orderBy: [date_ASC]
      ) {
        dimensions { date }
        sum { requests bytes cachedBytes cachedRequests threats pageViews }
        uniq { uniques }
      }
    }
  }
}`;

export class CloudflareClient {
  private readonly token: string;

  constructor(token: string) {
    this.token = token;
  }

  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    let res: Response;
    try {
      res = await fetch(`${API_BASE}${path}`, {
        ...init,
        headers: {
          Authorization: `Bearer ${this.token}`,
          'Content-Type': 'application/json',
          ...(init.headers ?? {}),
        },
      });
    } catch {
      throw new ApiError('Network error. Check your connection and try again.');
    }

    let body: Envelope<T> | null = null;
    try {
      body = (await res.json()) as Envelope<T>;
    } catch {
      body = null;
    }

    if (!body || !body.success) {
      const first = body?.errors?.[0];
      throw new ApiError(
        first?.message ?? `Request failed (${res.status})`,
        first?.code ?? res.status,
      );
    }
    return body.result;
  }

  private async requestPage<T>(path: string): Promise<Envelope<T[]>> {
    let res: Response;
    try {
      res = await fetch(`${API_BASE}${path}`, {
        headers: {
          Authorization: `Bearer ${this.token}`,
          'Content-Type': 'application/json',
        },
      });
    } catch {
      throw new ApiError('Network error. Check your connection and try again.');
    }
    let body: Envelope<T[]> | null = null;
    try {
      body = (await res.json()) as Envelope<T[]>;
    } catch {
      body = null;
    }
    if (!body || !body.success) {
      const first = body?.errors?.[0];
      throw new ApiError(
        first?.message ?? `Request failed (${res.status})`,
        first?.code ?? res.status,
      );
    }
    return body;
  }

  /** Fetch every page of a list endpoint (per_page=50, capped at 40 pages). */
  private async listAll<T>(basePath: string): Promise<T[]> {
    const sep = basePath.includes('?') ? '&' : '?';
    const out: T[] = [];
    let page = 1;
    let totalPages = 1;
    do {
      const env = await this.requestPage<T>(
        `${basePath}${sep}per_page=50&page=${page}`,
      );
      out.push(...env.result);
      totalPages = env.result_info?.total_pages ?? 1;
      page += 1;
    } while (page <= totalPages && page <= 40);
    return out;
  }

  // ---- Identity -----------------------------------------------------------

  verifyToken(): Promise<TokenVerifyResult> {
    return this.request<TokenVerifyResult>('/user/tokens/verify');
  }

  getUser(): Promise<CfUser> {
    return this.request<CfUser>('/user');
  }

  listAccounts(): Promise<CfAccount[]> {
    return this.listAll<CfAccount>('/accounts');
  }

  // ---- Zones --------------------------------------------------------------

  listZones(): Promise<Zone[]> {
    return this.listAll<Zone>('/zones');
  }

  getZone(zoneId: string): Promise<Zone> {
    return this.request<Zone>(`/zones/${zoneId}`);
  }

  getZoneSettings(zoneId: string): Promise<ZoneSetting[]> {
    return this.request<ZoneSetting[]>(`/zones/${zoneId}/settings`);
  }

  updateZoneSetting(
    zoneId: string,
    key: ZoneSettingKey,
    value: string,
  ): Promise<ZoneSetting> {
    return this.request<ZoneSetting>(`/zones/${zoneId}/settings/${key}`, {
      method: 'PATCH',
      body: JSON.stringify({ value }),
    });
  }

  /** Purge everything, or a specific list of file URLs when provided. */
  purgeCache(zoneId: string, files?: string[]): Promise<{ id: string }> {
    const body =
      files && files.length > 0 ? { files } : { purge_everything: true };
    return this.request<{ id: string }>(`/zones/${zoneId}/purge_cache`, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  // ---- DNS ----------------------------------------------------------------

  listDnsRecords(zoneId: string): Promise<DnsRecord[]> {
    return this.listAll<DnsRecord>(`/zones/${zoneId}/dns_records`);
  }

  getDnsRecord(zoneId: string, recordId: string): Promise<DnsRecord> {
    return this.request<DnsRecord>(`/zones/${zoneId}/dns_records/${recordId}`);
  }

  createDnsRecord(zoneId: string, input: DnsRecordInput): Promise<DnsRecord> {
    return this.request<DnsRecord>(`/zones/${zoneId}/dns_records`, {
      method: 'POST',
      body: JSON.stringify(input),
    });
  }

  updateDnsRecord(
    zoneId: string,
    recordId: string,
    input: DnsRecordInput,
  ): Promise<DnsRecord> {
    return this.request<DnsRecord>(`/zones/${zoneId}/dns_records/${recordId}`, {
      method: 'PUT',
      body: JSON.stringify(input),
    });
  }

  async deleteDnsRecord(zoneId: string, recordId: string): Promise<void> {
    await this.request<{ id: string }>(`/zones/${zoneId}/dns_records/${recordId}`, {
      method: 'DELETE',
    });
  }

  // ---- Workers --------------------------------------------------------------

  listWorkerScripts(accountId: string): Promise<WorkerScript[]> {
    return this.request<WorkerScript[]>(
      `/accounts/${accountId}/workers/scripts`,
    );
  }

  // ---- Analytics (GraphQL) --------------------------------------------------

  /**
   * Daily HTTP traffic for a zone over the last `days` days (default 7),
   * via the GraphQL Analytics API. Days with no traffic are omitted by the
   * API and simply absent from the result.
   */
  async getZoneAnalytics(zoneId: string, days = 7): Promise<AnalyticsDay[]> {
    const until = new Date();
    const since = new Date();
    since.setUTCDate(since.getUTCDate() - (days - 1));
    const fmt = (d: Date) => d.toISOString().slice(0, 10);

    let res: Response;
    try {
      res = await fetch(`${API_BASE}/graphql`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: ANALYTICS_QUERY,
          variables: { zoneTag: zoneId, since: fmt(since), until: fmt(until) },
        }),
      });
    } catch {
      throw new ApiError('Network error. Check your connection and try again.');
    }

    let body: GraphQlResponse | null = null;
    try {
      body = (await res.json()) as GraphQlResponse;
    } catch {
      body = null;
    }
    if (!body) {
      throw new ApiError(`Analytics request failed (${res.status})`, res.status);
    }
    if (body.errors && body.errors.length > 0) {
      throw new ApiError(body.errors[0].message);
    }

    const groups = body.data?.viewer?.zones?.[0]?.httpRequests1dGroups ?? [];
    return groups.map((g) => ({
      date: g.dimensions.date,
      requests: g.sum.requests,
      bytes: g.sum.bytes,
      cachedBytes: g.sum.cachedBytes,
      cachedRequests: g.sum.cachedRequests,
      threats: g.sum.threats,
      pageViews: g.sum.pageViews,
      uniques: g.uniq.uniques,
    }));
  }
}

export function createClient(token: string): CloudflareClient {
  return new CloudflareClient(token);
}
