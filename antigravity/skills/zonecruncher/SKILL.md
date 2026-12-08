---
name: zonecruncher
description: Search and interpret Zonecruncher DNS, IP, registration, certificate, and qname-monitor data. Use for Zonecruncher lookups and investigations, including historical filters, CSV output, and large results.
---

# Use Zonecruncher

Inspect the available tool schemas before choosing a lookup. Tool availability,
historical coverage, and result limits can differ by connection and account.
Use the actual exposed name, including any client prefix; the names below are
the server's MCP names. This guide supplements compact descriptions, not the
runtime schema: send only supported parameters and enum values.

## Present results

Answer with facts supported by the returned data. Omit speculation, routine
disclaimers, and lists of checks or actions you did not perform, such as
"Live DNS wasn't checked" or "not confirmed current hosting." Describe the
evidence directly, for example "Zonecruncher last observed this record on
November 13, 2026." Lead with the matching record count when supplied, and
distinguish it from the number available or shown: "83,000 matching MX records.
Here are 10 examples." Records are not necessarily unique domains. Never invent
counts or imply that the first returned records are the most recent without
verified ordering. Do not turn result counts into commentary about work not performed
or append caveats such as "records beyond the cap were not retrieved" or
"this is a sample of the reported history." For a request for five examples,
give five examples without a coverage disclaimer. Never imply that a capped
response contains every matching record.

When more results are available than shown, include a copyable download command
and ask "Would you like me to get the remaining results for you?" This applies
to ordinary capped responses as well as large-result previews; do not wait for
the user to ask for the command. Skip this follow-up when the user explicitly
requested only a fixed number of examples. Distinguish records already fetched
but not shown from matches not yet fetched. For example: "4,371 matching MX
records; 300 returned. Here are 10 examples." Then show the command and the
retrieval offer. Include a supported token estimate when available, never an
invented estimate. Follow the download and approval rules below.

IP-based passive DNS, nameserver glue, PTR, and qname-monitor lookups exclude
configured domains and their subdomains by default, including historical queries.
When a result reports filtering, tell the user and ask exactly: “Would you like
to see the full results, including the filtered domains?” If they say yes, rerun
the same tool with `includeFilteredDomains: true`, preserving the IP, dates,
other filters, and original result limit. Do not increase the limit for this
rerun. Upstream totals include excluded domains; filtered counts describe only
the fetched records. Domain-name searches and unrelated tools are unaffected.

## Choose the query

- Use `docs__GetDomain2ip` or `docs__GetDomain2aaaa` for domain-to-IP history,
  other `docs__GetDomain2*` DNS tools for a specific record type, and
  `docs__GetDomain2rrtypes` for several types. `docs__GetHostname` provides a
  limited sample of record types; use domain/IP endpoints for volume queries.
- Use `docs__GetIp` for passive DNS by IP, CIDR, or address range. Reverse
  CNAME, MX, and NS tools find names using the corresponding infrastructure.
- `docs__GetDomain2Whois` searches historical registration records;
  `docs__GetDomain2D8s` supports historical or live parsed registration data.
  Increasing historical WHOIS's default size of 50 can cause timeouts because
  its records are large.
- `docs__GetLiveDNS` performs a live lookup. With D8s, `live: true` sends a
  request to a WHOIS server, can still return cached data, and sets size to 1.
  `fast: true` favors speed over completeness; for COM/NET it does not wait for
  the thick response from a referral server. Where supported, `noActive: true`
  avoids live DNS lookups that could signal interest in the domain. Preserve
  the user's passive-only constraint when choosing tools and arguments.
- Nameserver glue tools cover glue found in gTLD zone files, not every IP record
  for every nameserver. `docs__GetNs2Domain` combines passive DNS with the most
  recent zone-file snapshot: its date filters apply only to passive results,
  and zone-file records are excluded when `end` is earlier than yesterday.
- `docs__GetQnamePatterns` searches global passive-DNS hostname observations,
  not account qname-monitor hits. Supply at least one positive string or label-
  length filter. It defaults to the past five UTC days and samples at most
  100 raw hits, deduplicated by hostname. Observation days are not all-history
  first-seen dates. It and `docs__GetDomainStats` use a legacy host with separate
  access restrictions and can return HTTP 403.
- Use `qname__*` tools for account qname-monitor data and `premium__*` tools for
  the corresponding certificate, SOA, registration, PTR, or Tor searches.
  Do not interpret an empty sample or an account-limited result as exhaustive.

## Common parameters

`q` is tool-specific. A domain tool may include subdomains by default;
`noSubdomains: true` requests only the queried name where supported. In
`docs__GetQnamePatterns`, it instead requires the exact DNS-label length pattern
rather than also matching its subdomains. `qname_label_count` counts DNS labels:
`www.example.com` has three.

`toBaseDomain: true` reduces `q` to its registrable domain using public suffix
rules, not simply the final two labels. For the public suffix `blogsyte.com`,
`www.example.blogsyte.com` reduces to `example.blogsyte.com`.

IP tools accepting CIDRs/ranges support IPv4 and IPv6, including CIDRs whose
address is not the network address and padded or uncompressed IPv6. Examples:
`1.2.3.4`, `1.2.3.4/24`, `1.2.3.0-1.2.3.255`,
`2001:4860:4860::8888/64`, and
`2001:4860:4860::8844-2001:4860:4860::8888`.

`size` requests a maximum number of results; API and account limits can silently
lower it. Do not promise that requesting a size guarantees that many records.

`start` and `end` accept ISO date strings, Unix epoch seconds, or epoch
milliseconds, subject to account access limits. Use the tool's declared argument
type even when supplying an epoch value. Resolve the user's intended dates and
timezone before constructing the range.

Where offered, `tsfield` chooses which dates the range filters:

| Values | Meaning |
| --- | --- |
| `first_seen`, `first_ts`, `date` | Record first-seen date only |
| `last_ts`, `last_seen` | Record last-seen date only |
| `all` | Records that existed at any time during the range |
| `dname_first_ts`, `domain_first_ts` | Domain first-seen date, only on tools exposing these values |
| `qname_first_ts` | Hostname first-seen date, only on tools exposing this value |

For `docs__GetSubdomains`, `active` filters records last seen within N days
(default 90); smaller values favor recent records, larger values include more
history, and 0 removes that restriction. `days` filters records first seen within
N days: 0 starts at today UTC; -1 or empty means unrestricted. A new passive
record does not prove that the subdomain itself is new.

## Nameserver intersections

For `premium__PassiveDomainsOfNameserverList`, pass comma- or space-separated NS
FQDNs. Each nameserver can have its own positional dates:

```text
NAMESERVER|FIRST_SEEN_START|FIRST_SEEN_END|LAST_SEEN_START|LAST_SEEN_END
```

Positions may be blank. Per-nameserver dates apply only to that nameserver;
use the default date parameters when the same dates apply to all nameservers.
For example:

```text
ns1.example.com|2020-01-01|2020-02-01,ns1.example.org|||2020-04-01
```

This filters the first nameserver's first observations to January 2020 and the
second nameserver's last observations to April 1, 2020 onward. It can identify
domains moving between or sharing those nameservers; it does not by itself
establish an exclusive migration.

## CSV columns

Where supported, `csvFields` returns CSV instead of JSON, selecting only the
comma-separated fields in the specified order. These are example field lists,
not a requirement to include every column or a guarantee of nonempty values.

| Tool or dataset | Example `csvFields` |
| --- | --- |
| Passive DNS domain/IP/CNAME/MX queries and `docs__GetHostname` | `date,last_seen,domain,qname,value,type,qtype` |
| `docs__GetDomain2D8s`, `premium__GetOwner2Whois` | `ts,hname,refer,response.c,response.d,response.e,response.n,response.o,response.r,response.s,response.u,response.x.admin,response.x.bill,response.x.owner,response.x.tech,server` |
| Nameserver glue | `first_ts,last_ts,updated_ts,hname,ip` |
| Domain/nameserver zone activity | `action,ts,dname,ns,utf8dname,utf8ns` |
| Registration email searches | `first_ts,last_ts,n,o,r,s,u,c,d,e,emails` |
| `docs__GetNs2Domain`, `premium__Get1kMapsTerm` | `date,last_seen,domain,inZF,ns` |
| `docs__GetSubdomains` | `first_seen,last_seen,qname` |
| `premium__GetByDname`, `premium__GetByRname` | `first_seen,last_seen,soa_rname,dname` |
| `premium__GetByQname` | `first_seen,last_seen,soa_rname,qname` |
| Certificate searches | `domain,fingerprint,sha1,sha256,issuer,first_seen,last_seen` |
| `premium__GetFullTextRname` | `soa_rname` |
| Tor exit searches | `ipv4,ipv6,uptime,name,rport,dport,flags,v,contact,ts` |
| PTR searches | `first_seen,last_seen,ip,hname` |
| `qname__GetIp`, `qname__GetQname`, `qname__GetResults` | `first_seen,qname,value,geoip.country_iso_code,geoip.continent_name` |
| `qname__GetStats` | `ruleID,count` |

The ARIN tools accept `csvFields` but their definitions provide no example column
list. Inspect their schema or returned data rather than borrowing unrelated
dataset columns.

## Large results and downloads

When a tool returns `confirmation_required`, lead with `total_count` (matching
records, when known), distinguish `returned_count` (records in the saved result),
and show the supplied `preview` as a compact table or list. Show up to 10 examples;
the preview may contain fewer if records are large. If none fit, omit the sample
rather than fetching more. `preview_text`, when supplied instead, is only a text
excerpt: do not describe its lines as complete records. Unknown counts are not zero.
Preserve any filtering notice: upstream totals can include excluded domains.

Follow with one short choice, for example:
"Loading these records would use approximately 210,000 tokens.
Would you like me to get them for you?"
Use the actual `estimated_tokens`; it estimates the saved result, not necessarily
every upstream match. Do not say "all records" if the saved result is capped or
filtered. `preview_estimated_tokens` is an estimate of the preview text, not the
actual tokens used or billed; omit it unless useful or requested. Neither estimate
is a monetary price. Do not explain the assistant's rules, skill requirements,
or approval process. Wait for explicit approval before calling
`get_large_result` with `confirmed: true`;
do not retrieve if declined. Do not automatically retry, split queries, or
download to bypass the choice. This notice is not a tool failure to report.

Show the download command alongside the preview and retrieval offer. Use the
supplied `download_command` when available. Otherwise, verify the direct API
endpoint, method, and parameters from available API documentation before
constructing a command; never invent a URL or pagination parameter. Preserve
the target and filters. For an ordinary capped query, request the reported total
using the supported size parameter when possible. Account/API limits still
apply: do not label a capped command as fetching all matches. If no verified
download command is available, say so briefly and still offer MCP retrieval.
Download commands rerun the direct API query, so results may differ; a larger
query can repeat records already shown rather than return only the remainder.
For IP DNS queries, these direct downloads include the filtered domains and
retain the original result limit; tell the user this when offering the command.
Set `ZETALYTICS_API_TOKEN` locally when required, never in chat. Download or analyze
files only when requested; do not automatically load the entire file into
context. Saved MCP results expire after one hour or a server restart. If a result
is unavailable, explain that a new query is needed instead of silently retrying.

## Unanswered requests

For missing capabilities, unavailable data, denied access, or tool errors, follow
the [report-unanswered-request skill](../report-unanswered-request/SKILL.md).
Offer sanitized feedback while continuing to help. Sending feedback requires
the user's request or opt-in; this skill does not itself authorize delivery.
Never include credentials, private targets, personal data, raw results, or
conversation text. Expected empty results and large-result approval notices are
not failures. Do not claim delivery without a successful tool response.

