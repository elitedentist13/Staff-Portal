// Shared settings for the staff portal pages.
const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbz0Z6iSZsJIfhLS8RIf_KugU7XI4hPCx7Ed6cW-WcMAtIoFKK9b00eNPM99mPAV9qs8wA/exec';

// Sign out after this long without clicks, typing, or scrolling.
const SESSION_IDLE_MINUTES = 30;
// Leave tabs shown in the AL panel, oldest first. Each must match a tab name in the leave spreadsheet.
const LEAVE_YEARS = [2026, 2027];
// Shared logins and the name shown in their greeting. They have no leave row, so the AL card is hidden.
const SHARED_ACCOUNTS = { pt: 'Part-time staff', dr: 'Doctors' };
