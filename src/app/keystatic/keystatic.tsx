"use client";

import { makePage } from "@keystatic/next/ui/app";
import config from "../../../keystatic.config";

/**
 * The Keystatic editor UI. This is the only place the admin/editor JavaScript
 * is loaded — it lives under the `/keystatic` route segment, so it never ends
 * up in the bundle of any public page (COMDIGIT-161.3, item 4).
 */
export default makePage(config);
