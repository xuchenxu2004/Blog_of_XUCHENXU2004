import { createHash } from 'node:crypto';
export const tagSlug = tag => 't-' + createHash('sha256').update(tag).digest('hex').slice(0,24);
export const tagPath = tag => '/tags/' + tagSlug(tag) + '/';
