// ── Entry point ──────────────────────────────────────────────────────

import { rebuildChips, filterGrid, renderMemeOfTheDay } from './render.js';
import { loadRemoteData, initMemesAuth } from './events.js';
import { state } from './state.js';
import { restoreBrowseState, navigation } from './url-sync.js';

// Typed while this module was still loading: the newest wish wins.
const search = document.getElementById('searchInput');
const typed = search.value.trim();
restoreBrowseState();
if (typed) search.value = state.searchQuery = typed;
navigation.replace();
rebuildChips();
filterGrid();
renderMemeOfTheDay();

void loadRemoteData();

void initMemesAuth().catch(() => {});
