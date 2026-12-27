# Accounts and Ownership Specification

**Project:** FACT website
**Status:** Draft
**Last updated:** 2026-10-10
**Related:** [[stack.md]], [[handover.md]], [[operations.md]], [[privacy.md]]

## 1. Purpose

Make sure the website never depends on one person. This file defines which accounts exist, who owns them, how access is granted and removed, and how accounts are recovered.

**This file lists accounts only. Never write passwords, API keys, or backup codes here or anywhere in the repository.** Secrets live in the shared password manager.

## 2. Principles

1. The **organization** owns every account. Individuals are members, never the only owner.
2. Every service that supports it has **at least two owners/admins**.
3. No shared personal logins where the service supports roles or member invites (GitHub, Cloudflare, Google Sheet sharing).
4. **2FA is mandatory** on every account. Backup codes are stored in the shared password manager.
5. The inventory in section 4 is updated every time access changes.
6. The domain name is the most valuable asset. It is registered in the organization's name.

## 3. Dedicated technical email

| Item | Rule |
|---|---|
| Address | `<factwebsite@gmail.com>` (TBD) |
| Purpose | Registration/contact email for technical accounts. Owns the Google Sheet and Apps Script for the ideas form. |
| Holders | The developer **and** at least one board member (president or another) |
| Recovery | Recovery phone numbers of two people, plus a secondary recovery email belonging to a board member |
| 2FA | Authenticator app. Not SMS only. Backup codes saved in the password manager. |
| Activity | Sign in at least every 3 months. Google may delete consumer accounts that are inactive for 2 years. |

**After the domain exists:** create an alias such as `web@<domain>` (Cloudflare Email Routing, free) that forwards to the dedicated email **and** to a board member. Use the alias as the contact email when registering new services where possible. If the Gmail account is ever lost, change where the alias forwards and recover the other accounts.

## 4. Account inventory

Fill in the `TBD` cells during setup and keep this table current.

| Service | Purpose | Owner / account holder | Members and roles | 2FA | Cost |
|---|---|---|---|---|---|
| Dedicated Google account | Owns the ideas Sheet + Apps Script, sends notification emails | Shared: developer + board member | Sheet shared individually (see roles) | Yes | Free |
| GitHub Organization | Repository, hosting trigger, CMS commits | Two owners, each with their **own personal** GitHub account (TBD, TBD) | Editors with Write access to the repo | Required for all members (org setting) | Free |
| Cloudflare | Hosting, DNS, Email Routing (later: Turnstile, R2) | Account registered with the dedicated email | Other people invited as members with their own emails | Yes | Free |
| Domain registrar | Domain name | Organization's legal name, president listed as contact (TBD registrar) | Registrar-level access for two people | Yes | About yearly fee (TBD) |
| Pages CMS (or Sveltia) | Content editing | Uses GitHub login, no separate account | Same as GitHub editors | Via GitHub | Free |
| Password manager | Shared credentials and backup codes | TBD (e.g. Bitwarden; check current free-plan limits for shared collections) | Developer, president, backup maintainer | Yes | Free |
| YouTube channel | Hosts embedded videos | Brand Account owned by the organization, at least two managers (TBD) | Editors who upload | Yes | Free |
| Newsletter provider (later) | Newsletter signup and sending | TBD | TBD | Yes | Free tier |
| Uptime monitor (optional) | Alerts if the site is down | Dedicated email | TBD | Yes | Free tier |

## 5. Roles

| Role | Who | Access |
|---|---|---|
| Technical owner | Developer (TBD) | Owner on GitHub org and Cloudflare, Apps Script, domain contact |
| Backup technical owner | Board member or second volunteer (**must be named before launch**) | Same access as technical owner |
| Content editor | President, plus 1-2 others (TBD) | GitHub repo Write access via the CMS. No Cloudflare access needed. |
| Ideas reader | People who triage submissions (TBD) | Google Sheet access (Editor if they update status, Viewer otherwise) |
| Board contact | President | Domain contact, holds the emergency access record |

Note: editors commit through the CMS, so branch protection on `main` must allow their commits. Decide this during the CMS spike (see `roadmap.md`).

## 6. Onboarding a person

1. Create their own accounts (GitHub, etc.) using their own email. Do not share the dedicated email's password.
2. Invite them to the GitHub org / Cloudflare / Google Sheet with the minimum role they need.
3. Confirm 2FA is on.
4. Add them to the password manager only if their role needs shared credentials.
5. Update the inventory.

## 7. Offboarding a person

1. Remove them from the GitHub org, Cloudflare members, YouTube channel managers, and the Google Sheet.
2. If they knew any shared password or the dedicated email's password, **change it** and issue new backup codes.
3. Replace them in the "backup technical owner" slot if needed.
4. Update the inventory.

## 8. Domain

- Registered to the organization (legal name), not a volunteer's personal name.
- Auto-renew on, with a payment method that does not depend on one person's card.
- Registrar lock on. Contact email is the role alias or the dedicated email.
- Calendar reminder 60 days before expiry for two people.

## 9. Emergency access record

A sealed or access-controlled record kept by the president (or board secretary), containing: how to reach the password manager's recovery, the dedicated Google account's backup codes, and the registrar login location. Check once a year that it is still valid (see `operations.md`).

## 10. Review

Review this file and test one account recovery every six months, or after any change of board or volunteers.
