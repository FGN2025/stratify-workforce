import { describe, expect, it } from 'vitest';
import { approvedWebhookDestination, publicWebhookUrl } from '../../supabase/functions/_shared/webhook-destination';

describe('Administrator-approved credential notice destinations', () => {
  it('rejects insecure, local, numeric and credential-bearing addresses', () => {
    for (const url of ['http://partner.example/notice', 'https://localhost/', 'https://127.0.0.1/', 'https://[::1]/', 'https://service.internal/', 'https://user:password@partner.example/', 'https://partner.example:8443/', 'https://partner.example/#fragment']) {
      expect(publicWebhookUrl(url)).toBeNull();
    }
    expect(publicWebhookUrl('https://studio.fgn.gg/notices')).toBe('https://studio.fgn.gg/notices');
  });
  it('requires approval of the exact destination before dispatch', () => {
    const approved = { webhook_url: 'https://studio.fgn.gg/notices', approved_url: 'https://studio.fgn.gg/notices', approved_by: 'administrator', approved_at: '2026-11-28T01:27:00Z' };
    expect(approvedWebhookDestination(approved)).toBe(true);
    expect(approvedWebhookDestination({ ...approved, approved_by: null })).toBe(false);
    expect(approvedWebhookDestination({ ...approved, approved_at: null })).toBe(false);
    expect(approvedWebhookDestination({ ...approved, webhook_url: 'https://another.example/notices' })).toBe(false);
    expect(approvedWebhookDestination({ webhook_url: approved.webhook_url })).toBe(false);
  });
});